import { useState, useRef, useEffect } from "react"
import { Icon } from "@/components/ui/Icon"
import { useTranslation } from "@/services/i18n"
import type { ImageAttachment } from "@/types"

interface CameraCaptureModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (attachment: ImageAttachment) => void
  activityTitle?: string
  stepTitle?: string
}

export function CameraCaptureModal({
  isOpen,
  onClose,
  onConfirm,
  activityTitle,
  stepTitle,
}: CameraCaptureModalProps) {
  const { t } = useTranslation()
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [previewAttachment, setPreviewAttachment] =
    useState<ImageAttachment | null>(null)
  const [hasConsent, setHasConsent] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Clean up video stream when modal closes or unmounts
  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  useEffect(() => {
    if (!isOpen) {
      stopCamera()
      setPreviewAttachment(null)
      setHasConsent(false)
      setCameraError(null)
      setIsProcessing(false)
    }
  }, [isOpen])

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
    setIsCameraActive(false)
  }

  const startCamera = async () => {
    setCameraError(null)
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError(
          "Camera access is not supported on this browser. Please upload an image instead.",
        )
        return
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      })

      setStream(mediaStream)
      setIsCameraActive(true)

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (err: any) {
      setIsCameraActive(false)
      if (
        err.name === "NotAllowedError" ||
        err.name === "PermissionDeniedError"
      ) {
        setCameraError(
          "Camera permission was denied. You can still select or upload a photo from your device.",
        )
      } else if (
        err.name === "NotFoundError" ||
        err.name === "DevicesNotFoundError"
      ) {
        setCameraError(
          "No camera found on this device. Please upload a picture from your files.",
        )
      } else {
        setCameraError(
          "Could not access camera. Please upload an image from your files.",
        )
      }
    }
  }

  // Compress & normalize client-side image to keep fast turnaround and under 2MB
  const processImageFile = async (file: File) => {
    setIsProcessing(true)
    setCameraError(null)

    // Allowed mime types
    const validTypes = ["image/jpeg", "image/png", "image/webp"]
    if (!validTypes.includes(file.type)) {
      setCameraError(
        "Unsupported format. Please select a JPEG, PNG, or WebP image.",
      )
      setIsProcessing(false)
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setCameraError(
        "Image is too large (over 10MB). Please choose a smaller photo.",
      )
      setIsProcessing(false)
      return
    }

    try {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          const maxDim = 1200
          let width = img.width
          let height = img.height

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width)
              width = maxDim
            } else {
              width = Math.round((width * maxDim) / height)
              height = maxDim
            }
          }

          const canvas = document.createElement("canvas")
          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext("2d")

          if (!ctx) {
            setCameraError("Failed to decode image on device.")
            setIsProcessing(false)
            return
          }

          ctx.drawImage(img, 0, 0, width, height)
          const mimeType = "image/jpeg"
          const dataUrl = canvas.toDataURL(mimeType, 0.85)
          const base64Data = dataUrl.split(",")[1]

          setPreviewAttachment({
            mimeType,
            base64Data,
            previewUrl: dataUrl,
            fileName: file.name,
          })
          stopCamera()
          setIsProcessing(false)
        }
        img.onerror = () => {
          setCameraError("Failed to load image. The file might be corrupted.")
          setIsProcessing(false)
        }
        img.src = (e.target?.result as string)
      }
      reader.readAsDataURL(file)
    } catch {
      setCameraError("An error occurred while reading the image file.")
      setIsProcessing(false)
    }
  }

  const captureFromVideo = () => {
    if (!videoRef.current) return
    setIsProcessing(true)

    try {
      const video = videoRef.current
      const width = video.videoWidth || 640
      const height = video.videoHeight || 480

      const canvas = document.createElement("canvas")
      const maxDim = 1200
      let targetW = width
      let targetH = height

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          targetH = Math.round((height * maxDim) / width)
          targetW = maxDim
        } else {
          targetW = Math.round((width * maxDim) / height)
          targetH = maxDim
        }
      }

      canvas.width = targetW
      canvas.height = targetH
      const ctx = canvas.getContext("2d")

      if (!ctx) {
        setCameraError("Unable to capture frame.")
        setIsProcessing(false)
        return
      }

      ctx.drawImage(video, 0, 0, targetW, targetH)
      const mimeType = "image/jpeg"
      const dataUrl = canvas.toDataURL(mimeType, 0.85)
      const base64Data = dataUrl.split(",")[1]

      setPreviewAttachment({
        mimeType,
        base64Data,
        previewUrl: dataUrl,
        fileName: `snap_${Date.now()}.jpg`,
      })
      stopCamera()
      setIsProcessing(false)
    } catch {
      setCameraError("Failed to snap picture.")
      setIsProcessing(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processImageFile(file)
    }
  }

  const handleConfirm = () => {
    if (previewAttachment) {
      onConfirm(previewAttachment)
      onClose()
    }
  }

  const handleRetake = () => {
    setPreviewAttachment(null)
    setHasConsent(false)
    setCameraError(null)
    startCamera()
  }

  const handleRemovePreview = () => {
    setPreviewAttachment(null)
    setHasConsent(false)
    setCameraError(null)
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="camera-modal-title"
    >
      <div className="relative flex max-h-[92dvh] w-full max-w-[440px] flex-col rounded-t-[32px] sm:rounded-[32px] border border-[#DEE7DD] bg-[#FAF7F0] p-5 shadow-2xl overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#2F6443] uppercase">
              <Icon name="camera" size={15} />
              <span>Show Companion</span>
            </div>
            <h2
              id="camera-modal-title"
              className="mt-1 text-xl font-bold text-[#142318]"
            >
              {previewAttachment ? "Check your photo" : "Show what's stuck"}
            </h2>
            {activityTitle && (
              <p className="mt-0.5 text-xs text-[#526658]">
                {activityTitle} {stepTitle ? `• ${stepTitle}` : ""}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-9 items-center justify-center rounded-full bg-[#EBF0EA] text-[#4A5D4F] hover:bg-[#DEE7DD]"
          >
            ✕
          </button>
        </div>

        {/* Informative Guidance */}
        {!previewAttachment && !isCameraActive && (
          <p className="mt-3 text-xs leading-relaxed text-[#516356]">
            Take a clear photo of your project or where you feel stuck. The AI
            Companion will review it against this step's instructions.
          </p>
        )}

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Error Alert */}
        {cameraError && (
          <div className="mt-3.5 rounded-2xl border border-[#F0D5D2] bg-[#FDF4F3] p-3 text-xs leading-relaxed text-[#8B342A]">
            <span className="font-bold">Notice: </span>
            {cameraError}
          </div>
        )}

        {/* Live Viewfinder Mode */}
        {isCameraActive && (
          <div className="relative mt-4 overflow-hidden rounded-2xl bg-black shadow-inner">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-64 w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={captureFromVideo}
                disabled={isProcessing}
                className="flex size-14 items-center justify-center rounded-full border-4 border-white bg-[#246B49] text-white shadow-lg transition active:scale-95 disabled:opacity-50"
                aria-label="Snap photo"
              >
                <div className="size-6 rounded-full bg-white" />
              </button>
              <button
                type="button"
                onClick={stopCamera}
                className="rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

            {/* Image Preview Mode */}
        {previewAttachment && (
          <div className="mt-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#D5E1D3] bg-black/5 shadow-inner">
              <img
                src={previewAttachment.previewUrl}
                alt="Captured preview"
                className="max-h-72 w-full object-contain"
              />
              <button
                type="button"
                onClick={handleRemovePreview}
                aria-label={t("camera.remove")}
                className="absolute top-2.5 right-2.5 rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs hover:bg-black/85 cursor-pointer"
              >
                {t("camera.remove")}
              </button>
            </div>

            {/* Explicit Consent Before Sending */}
            <label className="mt-3 flex items-start gap-2.5 rounded-2xl border border-[#D5E2D7] bg-white p-3 text-xs leading-relaxed text-[#2C4736] cursor-pointer">
              <input
                type="checkbox"
                checked={hasConsent}
                onChange={(e) => setHasConsent(e.target.checked)}
                className="mt-0.5 size-4.5 shrink-0 rounded accent-[#246B49]"
              />
              <span>{t("camera.consentLabel")}</span>
            </label>

            {/* Actions: Use Photo (Requires Consent), Retake, Choose File */}
            <div className="mt-3 space-y-2.5">
              <button
                type="button"
                onClick={handleConfirm}
                disabled={!hasConsent}
                className="flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#246B49] px-4 font-bold text-white shadow-[0_4px_14px_rgba(36,107,73,0.22)] transition hover:bg-[#1B553A] active:scale-[.99] disabled:opacity-45 cursor-pointer"
              >
                <Icon name="spark" size={17} />
                <span>{t("camera.usePhoto")}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#DCE4DA] bg-white text-xs font-bold text-[#35483B] hover:bg-[#F2F6F1] cursor-pointer"
                >
                  <Icon name="camera" size={14} />
                  <span>{t("camera.retake")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHasConsent(false)
                    fileInputRef.current?.click()
                  }}
                  className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#DCE4DA] bg-white text-xs font-bold text-[#35483B] hover:bg-[#F2F6F1] cursor-pointer"
                >
                  <Icon name="folder" size={14} />
                  <span>{t("camera.chooseFile")}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Selection Buttons (When not in preview and camera not running) */}
        {!previewAttachment && !isCameraActive && (
          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={startCamera}
              className="flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#246B49] px-4 font-bold text-white shadow-xs transition hover:bg-[#1B553A] active:scale-[.99]"
            >
              <Icon name="camera" size={19} />
              <span>Take photo with camera</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#D5E1D3] bg-white px-4 text-xs font-bold text-[#2D5E40] transition hover:bg-[#F3F7F2]"
            >
              <Icon name="folder" size={17} />
              <span>Upload photo from device</span>
            </button>
          </div>
        )}

        {/* Privacy Note */}
        <p className="mt-4 text-center text-[11px] leading-tight text-[#798A7D]">
          Tip: Avoid photographing faces, personal ID, or private documents.
        </p>
      </div>
    </div>
  )
}
