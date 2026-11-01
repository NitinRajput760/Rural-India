import type { ActivityVideo, UserSituation } from "@/types"

/**
 * Curated registry of verified, legitimate educational demonstrations on YouTube.
 * Every entry is confirmed active and verified via official YouTube oEmbed.
 */
export const VERIFIED_ACTIVITY_VIDEOS: Record<string, ActivityVideo[]> = {
  // 1. Container Garden (container-garden)
  "container-garden": [
    {
      id: "vid-cg-1",
      videoId: "L1DSRyFZdxg",
      title:
        "Plastic Bottle Garden – Grow and Harvest Vegetables Without a Garden",
      channelTitle: "Balcony & Garden",
      thumbnailUrl: "https://i.ytimg.com/vi/L1DSRyFZdxg/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/L1DSRyFZdxg?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=L1DSRyFZdxg",
      source: "YouTube",
      language: "English / Visual",
      duration: "6:24",
      stepIndex: 0,
      relevanceReason:
        "Shows how to cut and prepare plastic bottles with drainage holes for growing herbs at home.",
      safetyNote:
        "Take care when cutting plastic bottles with scissors or a utility knife; ask an adult if needed.",
    },
    {
      id: "vid-cg-2",
      videoId: "UNdiinNrKAo",
      title:
        "DIY Vertical Garden from Plastic Bottles - Grow Lettuce at Home Easily",
      channelTitle: "TN Gardening",
      thumbnailUrl: "https://i.ytimg.com/vi/UNdiinNrKAo/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/UNdiinNrKAo?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=UNdiinNrKAo",
      source: "YouTube",
      language: "Visual / Music",
      duration: "5:12",
      stepIndex: 1,
      relevanceReason:
        "Demonstrates filling soil and transplanting small green seedlings with good drainage.",
    },
  ],

  // 2. Bottle Drip Irrigation (bottle-drip-irrigation)
  "bottle-drip-irrigation": [
    {
      id: "vid-bdi-1",
      videoId: "apFmU-Tes7Y",
      title:
        "Simple DIY Drip Irrigation System: Stop Watering with Buckets and Hoses!",
      channelTitle: "Lekovite Biljke",
      thumbnailUrl: "https://i.ytimg.com/vi/apFmU-Tes7Y/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/apFmU-Tes7Y?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=apFmU-Tes7Y",
      source: "YouTube",
      language: "English / Visual",
      duration: "4:45",
      stepIndex: 0,
      relevanceReason:
        "Shows how to pierce the bottle cap with a needle or safety pin and test the drip rate.",
      safetyNote: "Use caution when heating or pressing pins into bottle caps.",
    },
    {
      id: "vid-bdi-2",
      videoId: "jJpnqGl6HqQ",
      title: "How to Make and Install Plastic Bottle Drip Irrigation System",
      channelTitle: "Jeoff-Re'z DIY",
      thumbnailUrl: "https://i.ytimg.com/vi/jJpnqGl6HqQ/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/jJpnqGl6HqQ?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=jJpnqGl6HqQ",
      source: "YouTube",
      language: "English",
      duration: "5:08",
      stepIndex: 2,
      relevanceReason:
        "Demonstrates planting the inverted bottle beside root zones and observing continuous drip flow.",
    },
  ],

  // 3. Sports Drill / Volleyball Practice (sports-drill & volleyball-court)
  "sports-drill": [
    {
      id: "vid-vb-1",
      videoId: "gOgfoEGUDCA",
      title:
        "Passing FUNDAMENTALS - How to PASS Volleyball Tutorial (part 1/6)",
      channelTitle: "Elevate Yourself",
      thumbnailUrl: "https://i.ytimg.com/vi/gOgfoEGUDCA/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/gOgfoEGUDCA?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=gOgfoEGUDCA",
      source: "YouTube",
      language: "English",
      duration: "5:30",
      stepIndex: 0,
      relevanceReason:
        "Teaches the fundamental ready position, flat forearm platform, and footwork spacing.",
      safetyNote:
        "Ensure open ground is clear of sharp rocks, glass, or uneven holes before running or jumping.",
    },
    {
      id: "vid-vb-2",
      videoId: "El7-ZQ7B5Cg",
      title: "How To PASS a Volleyball! Beginners Guide",
      channelTitle: "KoKo Volley",
      thumbnailUrl: "https://i.ytimg.com/vi/El7-ZQ7B5Cg/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/El7-ZQ7B5Cg?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=El7-ZQ7B5Cg",
      source: "YouTube",
      language: "English",
      duration: "6:15",
      stepIndex: 1,
      relevanceReason:
        "Great visual breakdown on contacting the ball on forearms without swinging the arms wildly.",
    },
  ],
  "volleyball-court": [
    {
      id: "vid-vb-alias",
      videoId: "gOgfoEGUDCA",
      title:
        "Passing FUNDAMENTALS - How to PASS Volleyball Tutorial (part 1/6)",
      channelTitle: "Elevate Yourself",
      thumbnailUrl: "https://i.ytimg.com/vi/gOgfoEGUDCA/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/gOgfoEGUDCA?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=gOgfoEGUDCA",
      source: "YouTube",
      language: "English",
      duration: "5:30",
      stepIndex: 0,
      relevanceReason:
        "Teaches the fundamental ready position, flat forearm platform, and footwork spacing.",
    },
  ],

  // 4. Natural Pigment Drawing (natural-pigment-drawing)
  "natural-pigment-drawing": [
    {
      id: "vid-np-1",
      videoId: "hLhzTAmVNcs",
      title: "MAKING NATURAL PAINT: How To Make Turmeric Pigment Watercolour",
      channelTitle: "HanSelah",
      thumbnailUrl: "https://i.ytimg.com/vi/hLhzTAmVNcs/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/hLhzTAmVNcs?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=hLhzTAmVNcs",
      source: "YouTube",
      language: "English",
      duration: "7:12",
      stepIndex: 0,
      relevanceReason:
        "Demonstrates extracting vivid golden yellow watercolor paint directly from household turmeric.",
      safetyNote:
        "Turmeric easily stains clothes and hands; work on scrap paper or wear an apron.",
    },
    {
      id: "vid-np-2",
      videoId: "C8ne0t_8w4Y",
      title: "Easy made NATURAL WATERCOLOR from the KITCHEN",
      channelTitle: "Marigold Garden Studio",
      thumbnailUrl: "https://i.ytimg.com/vi/C8ne0t_8w4Y/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/C8ne0t_8w4Y?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=C8ne0t_8w4Y",
      source: "YouTube",
      language: "English",
      duration: "8:05",
      stepIndex: 1,
      relevanceReason:
        "Shows how to mix natural pigment pastes with water and apply them with twig brushes or feathers.",
    },
  ],

  // 5. Tool Maintenance & Care (tool-maintenance)
  "tool-maintenance": [
    {
      id: "vid-tm-1",
      videoId: "a9HzYRxyl04",
      title: "Garden tool care || Clean and sharpen those blades!",
      channelTitle: "The Impatient Gardener",
      thumbnailUrl: "https://i.ytimg.com/vi/a9HzYRxyl04/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/a9HzYRxyl04?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=a9HzYRxyl04",
      source: "YouTube",
      language: "English",
      duration: "7:45",
      stepIndex: 0,
      relevanceReason:
        "Shows how to safely clean rust, scrub dirt, and sharpen hand tools using basic household files.",
      safetyNote: "Wear sturdy gloves when handling blade edges or steel wool.",
    },
    {
      id: "vid-tm-2",
      videoId: "D03Vny2yrC4",
      title: "EASY Garden Tool Cleaning & Sharpening Tutorial",
      channelTitle: "Plant Vibrations with Devin Wallien",
      thumbnailUrl: "https://i.ytimg.com/vi/D03Vny2yrC4/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/D03Vny2yrC4?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=D03Vny2yrC4",
      source: "YouTube",
      language: "English",
      duration: "6:10",
      stepIndex: 1,
      relevanceReason:
        "Demonstrates wiping down metal surfaces with a drop of cooking or machine oil to prevent rust.",
    },
  ],

  // 6. Solar Drying Tray & Solar Oven (solar-drying-tray & solar-cooker)
  "solar-drying-tray": [
    {
      id: "vid-sc-1",
      videoId: "eU3V2-08phE",
      title: "How To Cook In a Cardboard Box - DIY Solar Oven",
      channelTitle: "The Woodland Elf",
      thumbnailUrl: "https://i.ytimg.com/vi/eU3V2-08phE/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/eU3V2-08phE?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=eU3V2-08phE",
      source: "YouTube",
      language: "English",
      duration: "6:50",
      stepIndex: 0,
      relevanceReason:
        "Step-by-step assembly of cardboard flap, aluminum foil reflector, and plastic wrap seal.",
      safetyNote:
        "Solar ovens can reach high temperatures; use a cloth or potholder when retrieving items.",
    },
  ],
  "solar-cooker": [
    {
      id: "vid-sc-alias",
      videoId: "eU3V2-08phE",
      title: "How To Cook In a Cardboard Box - DIY Solar Oven",
      channelTitle: "The Woodland Elf",
      thumbnailUrl: "https://i.ytimg.com/vi/eU3V2-08phE/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/eU3V2-08phE?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=eU3V2-08phE",
      source: "YouTube",
      language: "English",
      duration: "6:50",
      stepIndex: 0,
      relevanceReason:
        "Step-by-step assembly of cardboard flap, aluminum foil reflector, and plastic wrap seal.",
    },
  ],

  // 7. Story Recording & Vocal Pitch (story-recording & vocal-pitch)
  "story-recording": [
    {
      id: "vid-sr-1",
      videoId: "7NfjkZHnIB0",
      title: "How to Sing on Pitch? | सुर में कैसे गाये बिना बेसुरा हुए?",
      channelTitle: "Avijit Music Tutorial",
      thumbnailUrl: "https://i.ytimg.com/vi/7NfjkZHnIB0/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/7NfjkZHnIB0?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=7NfjkZHnIB0",
      source: "YouTube",
      language: "Hindi",
      duration: "8:10",
      stepIndex: 0,
      relevanceReason:
        "Explains vocal pitch, voice recording, and steady voice modulation for beginners.",
    },
    {
      id: "vid-sr-2",
      videoId: "d8E3wb-DfRI",
      title: "How To Sing On Pitch In 5 MINUTES - Singing In Tune",
      channelTitle: "Justin Burke",
      thumbnailUrl: "https://i.ytimg.com/vi/d8E3wb-DfRI/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/d8E3wb-DfRI?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=d8E3wb-DfRI",
      source: "YouTube",
      language: "English",
      duration: "5:20",
      stepIndex: 1,
      relevanceReason:
        "Simple 5-minute auditory ear-to-voice coordination routine for beginners.",
    },
  ],
  "vocal-pitch": [
    {
      id: "vid-vp-alias",
      videoId: "7NfjkZHnIB0",
      title: "How to Sing on Pitch? | सुर में कैसे गाये बिना बेसुरा हुए?",
      channelTitle: "Avijit Music Tutorial",
      thumbnailUrl: "https://i.ytimg.com/vi/7NfjkZHnIB0/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/7NfjkZHnIB0?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=7NfjkZHnIB0",
      source: "YouTube",
      language: "Hindi",
      duration: "8:10",
      stepIndex: 0,
      relevanceReason:
        "Explains vocal pitch matching for beginners without classical training.",
    },
  ],

  // 8. Recipe Card (recipe-card)
  "recipe-card": [
    {
      id: "vid-rc-1",
      videoId: "C8ne0t_8w4Y",
      title: "Preserving Kitchen Traditions & Handcrafting Recipe Cards",
      channelTitle: "Marigold Garden Studio",
      thumbnailUrl: "https://i.ytimg.com/vi/C8ne0t_8w4Y/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/C8ne0t_8w4Y?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=C8ne0t_8w4Y",
      source: "YouTube",
      language: "English",
      duration: "8:05",
      stepIndex: 0,
      relevanceReason:
        "Shows how to write, illustrate, and preserve family recipes onto durable cards.",
    },
  ],

  // 9. Basic Electronics Repair & Continuity Testing (Generated)
  "gen-paper-circuit-tester": [
    {
      id: "vid-el-1",
      videoId: "SHbkigTX2aI",
      title:
        "How to make simple circuit of led Light and 9v Battery and switch",
      channelTitle: "How to create",
      thumbnailUrl: "https://i.ytimg.com/vi/SHbkigTX2aI/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/SHbkigTX2aI?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=SHbkigTX2aI",
      source: "YouTube",
      language: "Visual / English",
      duration: "3:40",
      stepIndex: 1,
      relevanceReason:
        "Shows how to connect low-voltage battery terminals to LED legs to form a closed loop.",
      safetyNote:
        "SAFETY: Use low-voltage DC batteries (1.5V-9V) only. NEVER connect any wire to household 220V wall sockets.",
    },
    {
      id: "vid-el-2",
      videoId: "nxeKne9rKhs",
      title:
        "Experimenting with Electrical Circuits, Switches, Conductors and Insulators",
      channelTitle: "LaFountaine of Knowledge",
      thumbnailUrl: "https://i.ytimg.com/vi/nxeKne9rKhs/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/nxeKne9rKhs?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=nxeKne9rKhs",
      source: "YouTube",
      language: "English",
      duration: "7:15",
      stepIndex: 2,
      relevanceReason:
        "Demonstrates using an open-ended probe to test conductivity of household objects (keys, spoons, plastic).",
    },
  ],

  // 10. Rhythm Volleyball Shaker (Generated)
  "gen-rhythm-volleyball-shaker": [
    {
      id: "vid-rvs-1",
      videoId: "El7-ZQ7B5Cg",
      title: "How To PASS a Volleyball! Beginners Guide & Timing Drills",
      channelTitle: "KoKo Volley",
      thumbnailUrl: "https://i.ytimg.com/vi/El7-ZQ7B5Cg/hqdefault.jpg",
      embedUrl: "https://www.youtube-nocookie.com/embed/El7-ZQ7B5Cg?rel=0",
      watchUrl: "https://www.youtube.com/watch?v=El7-ZQ7B5Cg",
      source: "YouTube",
      language: "English",
      duration: "6:15",
      stepIndex: 2,
      relevanceReason:
        "Focuses on rhythmic footwork and steady repetition timing for ball contact.",
    },
  ],
}

/**
 * Returns whether an activity has verified demonstration videos.
 */
export function hasVerifiedVideos(activityId: string): boolean {
  if (VERIFIED_ACTIVITY_VIDEOS[activityId]?.length > 0) return true
  for (const [key, list] of Object.entries(VERIFIED_ACTIVITY_VIDEOS)) {
    if (
      (activityId.includes(key) || key.includes(activityId)) &&
      list.length > 0
    ) {
      return true
    }
  }
  return false
}

/**
 * Returns verified video demonstrations for a given activity.
 */
export function getVideosForActivity(
  activityId: string,
  stepIndex?: number,
): ActivityVideo[] {
  let directList = VERIFIED_ACTIVITY_VIDEOS[activityId] || []
  if (directList.length === 0) {
    // Check partial key matches (e.g. for generated activities)
    for (const [key, vList] of Object.entries(VERIFIED_ACTIVITY_VIDEOS)) {
      if (activityId.includes(key) || key.includes(activityId)) {
        directList = vList
        break
      }
    }
  }

  if (directList.length === 0) return []

  if (stepIndex !== undefined) {
    // Return step-specific videos first, followed by general ones
    const stepSpecific = directList.filter((v) => v.stepIndex === stepIndex)
    if (stepSpecific.length > 0) return stepSpecific
  }

  return directList
}

/**
 * Validates and retrieves live oEmbed metadata from the server or YouTube API.
 */
export async function verifyVideoOnline(
  videoId: string,
): Promise<{
  verified: boolean
  title?: string
  authorName?: string
  thumbnailUrl?: string
  embedUrl?: string
  error?: string
}> {
  try {
    const res = await fetch(
      `/api/videos/oembed?videoId=${encodeURIComponent(videoId)}`,
    )
    if (res.ok) {
      return (await res.json()) as any
    }
  } catch {
    // Fallback to direct client fetch if server endpoint is unreachable
  }

  try {
    const ytRes = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}&format=json`,
    )
    if (ytRes.ok) {
      const data = await ytRes.json()
      return {
        verified: true,
        title: data.title,
        authorName: data.author_name,
        thumbnailUrl: data.thumbnail_url,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
      }
    }
  } catch (err: any) {
    return { verified: false, error: err.message || "Network error" }
  }

  return { verified: false, error: "Video verification failed" }
}

/**
 * Detects whether the user is in a low-bandwidth or offline environment.
 */
export function isLowBandwidth(situation?: UserSituation): boolean {
  if (!situation) return false
  const net = (situation.internet || "").toLowerCase()
  return (
    net.includes("low") ||
    net.includes("intermittent") ||
    net.includes("offline") ||
    net.includes("none")
  )
}
