import type { Idea, UserSituation } from "@/types"
import { translate, type UILang } from "@/services/i18n"

export interface IdeaCircumstanceFit {
  costLabel: string
  deviceLabel: string
  internetLabel: string
  simplerAlternative: string | null
  needsAdaptation: boolean
}

/**
 * Evaluates how an idea fits the user's stated circumstances without silently
 * hiding ideas. When resources, time, budget, or internet are constrained,
 * surfaces a practical simpler alternative.
 */
export function getIdeaCircumstanceFit(
  idea: Idea,
  situation: UserSituation,
  lang: UILang = "en",
): IdeaCircumstanceFit {
  // Honest cost category label (never inventing unverified prices)
  let costLabel = translate("fit.costFree", lang)
  if (idea.costCategory === "USES_EXISTING_MATERIALS") {
    costLabel = translate("fit.costHome", lang)
  } else if (idea.costCategory === "ADDITIONAL_COST_REQUIRED") {
    costLabel = translate("fit.costExtra", lang)
  } else if (idea.costCategory === "COST_NOT_VERIFIED") {
    costLabel = translate("fit.costVaries", lang)
  }

  // Device / Internet labels
  const needsInternet = Boolean(idea.internetRequired)
  const text = `${idea.title} ${idea.description} ${(idea.needs || []).join(" ")}`.toLowerCase()
  const needsComputer =
    /laptop|computer|python|html|scratch|code|spreadsheet/i.test(text)
  const needsPhone = /phone|app|audio|photo|camera|video/i.test(text)

  const deviceLabel = needsComputer
    ? translate("fit.deviceComputer", lang)
    : needsPhone
      ? translate("fit.devicePhone", lang)
      : translate("fit.deviceNone", lang)

  const internetLabel = needsInternet
    ? translate("fit.netOnline", lang)
    : translate("fit.netOffline", lang)

  // Detect circumstance mismatches & provide honest simpler starting alternatives
  const alternatives: string[] = []
  const isHi = lang === "hi"

  if (
    /free/i.test(situation.budget) &&
    (idea.costCategory === "ADDITIONAL_COST_REQUIRED" ||
      idea.costCategory === "COST_NOT_VERIFIED")
  ) {
    alternatives.push(
      isHi
        ? "मुफ़्त शुरुआत: कागज़ के स्केच या घर की पुरानी चीज़ों से शुरू करें"
        : idea.reusableMaterials && idea.reusableMaterials.length > 0
          ? `Free start: substitute with ${idea.reusableMaterials.slice(0, 2).join(" or ")}`
          : "Free start: begin with a paper sketch or household substitutes",
    )
  }

  if (
    situation.devices === "No personal digital device" &&
    (needsComputer || needsPhone)
  ) {
    alternatives.push(
      isHi
        ? "बिना डिवाइस के शुरुआत: पहले कागज़ या हाथ से करने वाला हिस्सा आज़माएँ"
        : "No device needed to start: try the offline paper or hands-on version first",
    )
  } else if (situation.devices === "Smartphone" && needsComputer) {
    alternatives.push(
      isHi
        ? "फ़ोन से शुरुआत: पहले कागज़ पर योजना बनाएं या मोबाइल ब्राउज़र टूल इस्तेमाल करें"
        : "Phone-friendly start: plan the logic on paper or use a free mobile browser tool",
    )
  }

  if (
    (situation.internet === "Mostly offline" ||
      situation.internet === "No internet") &&
    needsInternet
  ) {
    alternatives.push(
      isHi
        ? "ऑफ़लाइन शुरुआत: पहले बिना इंटरनेट वाले हिस्से से शुरू करें"
        : "Offline start: try the hands-on steps without internet first",
    )
  }

  if (
    (situation.time === "10–15 minutes" || situation.time === "15–30 min") &&
    /hour|hr|day|week|35|40|45|50|60/i.test(idea.time)
  ) {
    alternatives.push(
      isHi
        ? "छोटा सत्र: आज केवल पहला चरण (10–15 मिनट) करें और कभी भी रोकें"
        : "Short session: do just Step 1 today (10–15 min) and pause anytime",
    )
  }

  return {
    costLabel,
    deviceLabel,
    internetLabel,
    simplerAlternative: alternatives.length > 0 ? alternatives[0] : null,
    needsAdaptation: alternatives.length > 0,
  }
}

/**
 * Clearly separates what interests an idea relates to vs. what the user
 * might explore or practise (without claiming the user already has that skill).
 */
export function getIdeaTags(
  idea: Idea,
  lang: UILang = "en",
): {
  relatedInterests: string[]
  practiseFocus: string
} {
  const relatedInterests =
    idea.interests && idea.interests.length > 0
      ? idea.interests.slice(0, 2)
      : [idea.category || idea.eyebrow]

  const practiseFocus =
    lang === "hi"
      ? idea.skills && idea.skills.length > 0
        ? `अभ्यास: ${idea.skills.slice(0, 2).join(", ")}`
        : "करके सीखने का प्रयोग"
      : idea.learning ||
        (idea.skills && idea.skills.length > 0
          ? `Practise: ${idea.skills.slice(0, 2).join(", ")}`
          : "Hands-on experimentation")

  return {
    relatedInterests,
    practiseFocus,
  }
}
