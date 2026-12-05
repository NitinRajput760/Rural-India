import type { Idea, PlanStep } from "@/types"
import { combinationIdeas } from "./combinationIdeas"

export const broadInterestCategories = [
  "Music and performing arts",
  "Sports and physical activities",
  "Art, drawing and design",
  "Technology and coding",
  "Gaming and digital creativity",
  "Making, building and repairing",
  "Nature and outdoor activities",
  "Communication and storytelling",
  "Business and entrepreneurship",
  "Other interests",
]

export const everydayAbilityExamples = [
  "Playing an instrument",
  "Singing or dancing",
  "Video editing",
  "Drawing",
  "Explaining things to others",
  "Problem-solving",
  "Organising activities",
  "Using digital tools",
  "Working with hands",
  "Sports and physical coordination",
  "Writing and communication",
]

export const circumstanceOptions = {
  time: [
    "10–15 minutes",
    "30 minutes",
    "1 hour",
    "A few hours per week",
    "Flexible / varies",
  ],
  budget: [
    "Prefer completely free activities",
    "Very limited budget",
    "Small budget available",
    "Flexible",
  ],
  devices: [
    "Smartphone",
    "Computer or laptop",
    "Tablet",
    "Shared device",
    "No personal digital device",
  ],
  internet: [
    "Reliable internet",
    "Limited or slow internet",
    "Occasional access",
    "Mostly offline",
  ],
  resources: [
    "Basic household materials",
    "Tools and equipment",
    "Creative materials",
    "Access to a workspace",
    "Local people or places to learn from",
  ],
}

export const interests = [
  "Sports",
  "Singing & music",
  "Repairing things",
  "Drawing",
  "Cooking",
  "Technology",
  "Farming & gardening",
  "Helping others",
  "Making things",
  "Other",
]

export const abilities = [
  "Working with my hands",
  "Explaining clearly",
  "Finding solutions",
  "Being patient",
  "Organising things",
  "Learning by watching",
]

export const interestDisplayNames: Record<string, string> = {
  "Music and performing arts": "Music",
  "Sports and physical activities": "Sports",
  "Art, drawing and design": "Art",
  "Technology and coding": "Tech",
  "Gaming and digital creativity": "Gaming",
  "Making, building and repairing": "Making",
  "Nature and outdoor activities": "Nature",
  "Communication and storytelling": "Speaking",
  "Business and entrepreneurship": "Business",
  "Singing & music": "Music",
  "Repairing things": "Repair",
  "Farming & gardening": "Gardening",
  "Helping others": "Teaching",
  "Making things": "Craft",
  Technology: "Coding",
  Sports: "Sports",
  Drawing: "Drawing",
  Cooking: "Cooking",
  Other: "Explore",
  Guitar: "Guitar",
  Coding: "Coding",
  Singing: "Singing",
  Design: "Design",
  Writing: "Writing",
  Robotics: "Robotics",
  Dance: "Dance",
  Photography: "Photo",
  Video: "Video",
  AI: "AI",
}

export const interestHindiDisplayNames: Record<string, string> = {
  "Music and performing arts": "संगीत",
  "Sports and physical activities": "खेल",
  "Art, drawing and design": "कला",
  "Technology and coding": "तकनीक",
  "Gaming and digital creativity": "गेमिंग",
  "Making, building and repairing": "निर्माण",
  "Nature and outdoor activities": "प्रकृति",
  "Communication and storytelling": "संवाद",
  "Business and entrepreneurship": "व्यापार",
}

export const abilityDisplayNames: Record<string, string> = {
  "Playing an instrument": "Instrument",
  "Singing or dancing": "Performing",
  "Video editing": "Video",
  Drawing: "Drawing",
  "Explaining things to others": "Explaining",
  "Problem-solving": "Logic",
  "Organising activities": "Organising",
  "Using digital tools": "Digital",
  "Working with hands": "Hands-on",
  "Sports and physical coordination": "Sports",
  "Writing and communication": "Writing",
  "Working with my hands": "Hands-on",
  "Explaining clearly": "Speaking",
  "Finding solutions": "Logic",
  "Being patient": "Patience",
  "Organising things": "Organising",
  "Learning by watching": "Observing",
}

export const abilityHindiDisplayNames: Record<string, string> = {
  "Playing an instrument": "वाद्य",
  "Singing or dancing": "गायन-नृत्य",
  "Video editing": "वीडियो",
  Drawing: "चित्रकारी",
  "Explaining things to others": "समझाना",
  "Problem-solving": "तर्क",
  "Organising activities": "आयोजन",
  "Using digital tools": "डिजिटल",
  "Working with hands": "हस्तकला",
  "Sports and physical coordination": "खेल",
  "Writing and communication": "लेखन",
}

export function getDisplayInterestName(
  interest: string,
  lang: "en" | "hi" = "en",
): string {
  if (lang === "hi" && interestHindiDisplayNames[interest]) {
    return interestHindiDisplayNames[interest]
  }
  return interestDisplayNames[interest] || interest
}

export function getDisplayAbilityName(
  ability: string,
  lang: "en" | "hi" = "en",
): string {
  if (lang === "hi" && abilityHindiDisplayNames[ability]) {
    return abilityHindiDisplayNames[ability]
  }
  return abilityDisplayNames[ability] || ability
}

export const ideas: Idea[] = combinationIdeas

export const initialPlan: PlanStep[] = [
  {
    title: "Find a safe container",
    action:
      "Choose and clean one used container. Make sure it is safe to handle.",
    materials: "Used cup, bottle or small bucket",
    time: "10 min",
    alternative: "Fold a small paper pot or ask if a spare pot is available.",
  },
  {
    title: "Prepare it for planting",
    action: "Add small drainage holes with help, then fill it with soil.",
    materials: "Soil, water and a tool for holes",
    time: "15 min",
    safetyWarning:
      "Always place the container on a firm wooden board or cutting block. Never hold the plastic cup or bottle in your palm while puncturing.",
    alternative:
      "Ask an adult to make the holes, or use a container that already drains.",
  },
  {
    title: "Plant and observe",
    action:
      "Plant a seed or cutting, water lightly, and note one change each day.",
    materials: "Seed or cutting, water, scrap paper",
    time: "10 min today",
    alternative:
      "If no seed is available, place soil in the container and add planting later.",
  },
]

export function planForIdea(ideaId: string): PlanStep[] {
  const matched = ideas.find((i) => i.id === ideaId)
  if (matched?.steps && matched.steps.length > 0) {
    return matched.steps.map((step) => ({ ...step }))
  }

  if (ideaId === "recipe-card") {
    return [
      {
        title: "Choose one simple recipe",
        action:
          "Ask someone nearby about a familiar recipe with a few clear steps.",
        materials: "Paper and a pen or pencil",
        time: "10 min",
        alternative:
          "Write down a snack or drink you already know how to prepare.",
      },
      {
        title: "Record the main steps",
        action:
          "Listen, then write or draw the first three steps in your own words.",
        materials: "Paper, pen or pencil",
        time: "20 min",
        alternative:
          "Use simple symbols if writing the full instructions is difficult.",
      },
      {
        title: "Check the guide",
        action:
          "Read the card back to the person who shared the recipe and make one improvement.",
        materials: "Your draft recipe card",
        time: "10 min",
        alternative:
          "Read it aloud to yourself and mark anything that feels unclear.",
      },
    ]
  }

  if (ideaId === "sports-drill") {
    return [
      {
        title: "Check the practice space",
        action:
          "Find a small clear area and remove anything that could cause a trip or fall.",
        materials: "A safe open area",
        time: "5 min",
        alternative:
          "Plan the drill on paper if no safe space is available today.",
      },
      {
        title: "Choose one movement",
        action:
          "Pick one easy movement and decide where it starts and finishes.",
        materials: "Chalk or two visible markers",
        time: "10 min",
        alternative:
          "Use two stones, sticks, or lines already on the ground as markers.",
      },
      {
        title: "Test and adjust",
        action:
          "Try the drill slowly, then change one part to make it clearer or safer.",
        materials: "Your marked practice area",
        time: "10 min",
        alternative: "Explain the drill aloud without doing the movement.",
      },
    ]
  }

  if (ideaId === "tool-maintenance") {
    return [
      {
        title: "Inspect the tool safely",
        action:
          "Select one metal tool and check for loose parts or rough rust patches under adult supervision.",
        materials: "Old tool, coarse cloth",
        time: "5 min",
        safetyWarning:
          "Adult supervision required. Keep sharp blade edges pointed away from your body. Wear gloves if edges are jagged.",
        alternative: "Ask an adult to suggest a tool that needs cleaning.",
      },
      {
        title: "Scrub rust away",
        action:
          "Rub the rusted areas firmly with a dry cloth or handful of dry sand.",
        materials: "Cloth or sand",
        time: "15 min",
        safetyWarning:
          "Focus on cleaning and removing rust. Do not attempt freehand sharpening or grinding without an experienced adult.",
        alternative:
          "Use crumpled paper or dry soil if no sand or rough cloth is handy.",
      },
      {
        title: "Apply protective oil",
        action:
          "Put three drops of oil on a rag and wipe down the metal surface thinly.",
        materials: "A few drops of oil and rag",
        time: "5 min",
        alternative: "Store in a dry cloth wrap until oil is available.",
      },
    ]
  }

  if (ideaId === "natural-pigment-drawing") {
    return [
      {
        title: "Collect pigment materials",
        action:
          "Gather a pinch of turmeric, dark soil, or crushed green leaves.",
        materials: "Natural ingredients and 2 bottle caps",
        time: "10 min",
        alternative: "Use charcoal from cooking fire or used tea leaves.",
      },
      {
        title: "Make your natural paint",
        action:
          "Add a few drops of water and stir with a stick until a rich paste forms.",
        materials: "Water and mixing stick",
        time: "10 min",
        alternative: "Add a pinch of flour if the mixture is too runny.",
      },
      {
        title: "Create a patterned card",
        action:
          "Dip your twig or feather and paint a pattern or local landscape.",
        materials: "Scrap cardboard or paper",
        time: "15 min",
        alternative: "Finger-paint lightly if no twig brush is available.",
      },
    ]
  }

  if (ideaId === "bottle-drip-irrigation") {
    return [
      {
        title: "Prepare bottle and cap",
        action:
          "Rinse a clean bottle and carefully press one pinhole into the cap.",
        materials: "Plastic bottle, sewing needle or safety pin, wooden block",
        time: "10 min",
        safetyWarning:
          "Place the cap flat on a firm wooden board. Press the pin downward into the wood. Never hold the cap in your hand while puncturing.",
        alternative:
          "Ask an adult to make the hole using a heated nail or drill.",
      },
      {
        title: "Test flow speed",
        action:
          "Fill with water and hold upside down to confirm it drips slowly rather than pours.",
        materials: "Water",
        time: "5 min",
        alternative:
          "Adjust the hole size or stuff a tiny piece of cotton if too fast.",
      },
      {
        title: "Install by plant roots",
        action:
          "Dig a 3-inch hole next to plant roots, insert bottle upside down, and pack soil.",
        materials: "Small stick or trowel",
        time: "10 min",
        alternative: "Prop with two sticks if the bottle leans.",
      },
    ]
  }

  return initialPlan.map((step) => ({ ...step }))
}
