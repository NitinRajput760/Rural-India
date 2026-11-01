import type { IncomingMessage, ServerResponse } from "node:http"

export interface VerifiedVideoOembedResponse {
  verified: boolean
  videoId: string
  title?: string
  authorName?: string
  authorUrl?: string
  thumbnailUrl?: string
  embedUrl?: string
  watchUrl?: string
  error?: string
}

const memoryOembedCache = new Map<string, {
  data: VerifiedVideoOembedResponse
  timestamp: number
}>()
const CACHE_TTL_MS = 1000 * 60 * 60 * 6 // 6 hours

/**
 * Validates YouTube video ID format (11 characters, base64url charset).
 */
export function isValidYouTubeId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{11}$/.test(id)
}

/**
 * Fetches verified oEmbed metadata directly from YouTube's official public API.
 */
export async function fetchYouTubeOembed(
  videoId: string,
): Promise<VerifiedVideoOembedResponse> {
  if (!isValidYouTubeId(videoId)) {
    return {
      verified: false,
      videoId,
      error: "Invalid YouTube video ID format",
    }
  }

  // Check memory cache
  const cached = memoryOembedCache.get(videoId)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data
  }

  const targetUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}&format=json`

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 5000)

  try {
    const res = await fetch(targetUrl, { signal: controller.signal })
    clearTimeout(timeoutId)

    if (!res.ok) {
      const errRes: VerifiedVideoOembedResponse = {
        verified: false,
        videoId,
        error: `YouTube video unavailable or private (HTTP ${res.status})`,
      }
      return errRes
    }

    const data = (await res.json()) as any

    const result: VerifiedVideoOembedResponse = {
      verified: true,
      videoId,
      title:
        typeof data.title === "string"
          ? data.title
          : "Educational Demonstration",
      authorName:
        typeof data.author_name === "string"
          ? data.author_name
          : "YouTube Creator",
      authorUrl:
        typeof data.author_url === "string" ? data.author_url : undefined,
      thumbnailUrl:
        typeof data.thumbnail_url === "string"
          ? data.thumbnail_url
          : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    }

    memoryOembedCache.set(videoId, { data: result, timestamp: Date.now() })
    return result
  } catch (err: any) {
    clearTimeout(timeoutId)
    return {
      verified: false,
      videoId,
      error:
        err.name === "AbortError"
          ? "Verification timed out"
          : err.message || "Failed to reach YouTube",
    }
  }
}

/**
 * HTTP Middleware handler for `GET /api/videos/oembed`.
 */
export async function handleVideoOembedRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  res.setHeader("Content-Type", "application/json")
  res.setHeader("Cache-Control", "public, max-age=3600")

  if (req.method !== "GET") {
    res.statusCode = 405
    res.end(
      JSON.stringify({
        error: "METHOD_NOT_ALLOWED",
        message: "Only GET supported",
      }),
    )
    return
  }

  const parsedUrl = new URL(
    req.url || "",
    `http://${req.headers.host || "localhost"}`,
  )
  const videoId = String(
    (req as any).query?.videoId || parsedUrl.searchParams.get("videoId") || "",
  ).trim()

  if (!videoId) {
    res.statusCode = 400
    res.end(
      JSON.stringify({
        error: "BAD_REQUEST",
        message: "Missing videoId parameter",
      }),
    )
    return
  }

  const result = await fetchYouTubeOembed(videoId)
  res.statusCode = result.verified ? 200 : 404
  res.end(JSON.stringify(result))
}
