import type { Idea, PlanStep } from "@/types"

export const combinationIdeas: Idea[] = [
  {
    id: "container-garden",
    title: "Build a small container garden",
    eyebrow: "Gardening + Craft",
    description:
      "Grow fresh herbs or microgreens using clean recycled household containers.",
    fit: "Combines plant care and hands-on making with simple kitchen items.",
    time: "20–30 min",
    cost: "",
    place: "Window sill, doorstep or balcony",
    needs: [
      "Reused plastic bottle or carton",
      "Soil or garden mud",
      "Seeds or onion bottom",
      "Water",
    ],
    reusableMaterials: [
      "Cut plastic container",
      "Food carton",
      "Scrap cotton for drainage",
    ],
    experiment:
      "Plant one onion root cutting in moist soil and record leaf growth over 3 days.",
    caution:
      "Wash containers thoroughly before use. Use dull scissors for plastic cutting.",
    category: "Growing & Craft",
    difficulty: "Beginner",
    interests: ["Gardening", "Craft", "Nature"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Prepare the container",
        action:
          "Clean a discarded carton or bottle and poke two small drainage holes in the bottom.",
        materials: "Plastic bottle or milk carton, nail or pencil",
        time: "10 min",
        alternative:
          "Use an unglazed clay cup or coconut half that naturally breathes.",
      },
      {
        title: "Fill and plant",
        action:
          "Fill with moist soil leaving 2 cm at the top, and place seeds or an onion root base.",
        materials: "Soil, seed or kitchen scrap",
        time: "10 min",
        alternative:
          "Use fenugreek (methi) or coriander seeds from the kitchen spice rack.",
      },
      {
        title: "Position and observe",
        action:
          "Place in indirect sunlight, sprinkle water drops, and note daily height changes.",
        materials: "Window sill, small scrap paper for notes",
        time: "5 min daily",
        alternative:
          "Keep near any well-ventilated doorway with morning daylight.",
      },
    ],
  },
  {
    id: "recipe-card",
    title: "Create an illustrated family recipe card",
    eyebrow: "Drawing + Cooking",
    description:
      "Interview a family member and illustrate a traditional recipe step-by-step.",
    fit: "Connects kitchen traditions with visual sketching and lettering.",
    time: "30–40 min",
    cost: "",
    place: "Kitchen table or quiet desk",
    needs: [
      "Blank paper or cardboard scrap",
      "Pen or pencil",
      "Colors or tea stain",
    ],
    reusableMaterials: ["Back of clean packaging cardboard", "Colored pens"],
    experiment:
      "Sketch the 3 key ingredients in simple outline shapes before writing the instructions.",
    caution:
      "Keep paper away from open flames or wet kitchen counters while cooking.",
    category: "Creative & Food",
    difficulty: "Beginner",
    interests: ["Drawing", "Cooking", "Writing"],
    skills: ["Hands-on", "Storytelling"],
    steps: [
      {
        title: "Collect the steps",
        action:
          "Ask an elder or cook for exact proportions of their favorite simple recipe.",
        materials: "Scrap notepad and pen",
        time: "15 min",
        alternative: "Document a snack you already know how to make perfectly.",
      },
      {
        title: "Draw ingredient icons",
        action:
          "Draw small outline icons for each spice, grain, or vegetable used.",
        materials: "Paper card, pencil",
        time: "15 min",
        alternative:
          "Cut out pictures from old magazines or use simple colored shapes.",
      },
      {
        title: "Add numbered instructions",
        action:
          "Write concise 1-2-3 steps in clear lettering and share the finished card.",
        materials: "Fine pen or sketch marker",
        time: "10 min",
        alternative:
          "Read the card aloud to confirm every step is crystal clear.",
      },
    ],
  },
  {
    id: "sports-drill",
    title: "Mark a simple volleyball practice area",
    eyebrow: "Sports + Craft",
    description:
      "Mark an accurate target zone using chalk or sticks to practice passing drills.",
    fit: "Combines active sports skills with DIY spatial layout.",
    time: "20–30 min",
    cost: "",
    place: "Yard, ground or rooftop",
    needs: [
      "Ball (volleyball or light rubber ball)",
      "Chalk, chalk stone or twigs",
      "Wall or open wall boundary",
    ],
    reusableMaterials: ["Brick piece as chalk", "Stones for court corners"],
    experiment:
      "Complete 10 consecutive controlled passes into a marked 1x1 meter wall target.",
    caution:
      "Clear stones or trip hazards from your footwork area before jumping.",
    category: "Sports & Movement",
    difficulty: "Beginner",
    interests: ["Sports", "Craft"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Clear your court area",
        action:
          "Sweep away loose pebbles and mark a standing line 2 meters from a flat wall.",
        materials: "Broom, chalk or chalk piece",
        time: "10 min",
        alternative: "Use two slippers to mark your standing boundary.",
      },
      {
        title: "Draw target zones",
        action:
          "Draw three height target boxes at shoulder, head, and overhead reach on the wall.",
        materials: "Chalk or tape",
        time: "10 min",
        alternative:
          "Pick distinct brick outlines on an existing wall as targets.",
      },
      {
        title: "Drill passing sets",
        action:
          "Perform 15 two-handed sets aiming into the highest target box without catching.",
        materials: "Ball",
        time: "15 min",
        alternative: "Use a rolled-up cloth ball if practising indoors.",
      },
    ],
  },
  {
    id: "tool-maintenance",
    title: "Inspect and maintain a hand tool (Adult Supervision Required)",
    eyebrow: "Repair + Safety",
    description:
      "Remove surface rust, lubricate moving pivot joints, and safely inspect cutting edges under adult supervision.",
    fit: "Develops hands-on mechanical appreciation for preserving everyday tools safely.",
    time: "25–35 min",
    cost: "",
    place: "Worktable or outdoors on scrap paper",
    needs: [
      "Hand shears or dull garden tool",
      "Cooking oil or machine oil",
      "Coarse cloth or fine sandpaper",
      "Clean rag",
    ],
    reusableMaterials: [
      "Used cotton rag",
      "Cooking mustard or coconut oil for rust prevention",
    ],
    experiment:
      "Observe how removing grime and oiling the pivot restores smooth mechanical movement.",
    caution:
      "⚠️ Safety Warning: Competent adult supervision is mandatory. Always stroke away from your fingers and body. Never test blade sharpness directly with your thumb or bare skin.",
    category: "Repair & Making",
    difficulty: "Intermediate",
    interests: ["Repair", "Craft"],
    skills: ["Hands-on", "Patience"],
    steps: [
      {
        title: "Scrub surface rust",
        action:
          "Place tool flat on scrap cardboard. Rub rusted areas firmly with a coarse cloth or fine sandpaper, stroking strictly away from your holding hand.",
        materials: "Sandpaper or abrasive cloth, dry rag",
        time: "10 min",
        alternative:
          "Rub with lemon peel dipped in salt to loosen surface oxidation.",
        safetyWarning:
          "Keep holding hand well behind the tool. Never scrub towards yourself.",
      },
      {
        title: "Inspect edge bevel & clean burrs (Adult Supervision Required)",
        action:
          "With an adult present, inspect the cutting edge for nicks. Smooth minor burrs by wiping an oiled smoothing pad strictly away from the blade edge. If the blade has deep nicks, do not grind freehand—pause and consult an adult with a clamped sharpening guide.",
        materials:
          "Fine smoothing pad or unglazed ceramic base, 2 drops oil, protective cloth",
        time: "15 min",
        alternative:
          "If no adult is available to supervise edge inspection, skip this step and proceed to pivot lubrication.",
        safetyWarning:
          "Adult supervision mandatory. Never test edge sharpness with bare skin.",
      },
      {
        title: "Lubricate moving pivot",
        action:
          "Apply two drops of household oil to the pivot screw, work the hinge gently, and wipe away all excess oil so handles remain dry and secure.",
        materials: "Drop of oil, clean rag",
        time: "5 min",
        alternative: "Wipe with a few drops of coconut or mineral oil.",
        safetyWarning:
          "Wipe handles completely dry so the tool cannot slip in hand.",
      },
    ],
  },
  {
    id: "natural-pigment-drawing",
    title: "Make natural earth paint",
    eyebrow: "Drawing + Nature",
    description:
      "Extract color pigments from soil, charcoal, turmeric, and leaves for painting.",
    fit: "Explores art and chemistry using organic elements found around your home.",
    time: "30–45 min",
    cost: "",
    place: "Outdoor porch or kitchen corner",
    needs: [
      "Turmeric, crushed charcoal, red soil",
      "Small bowls or bottle caps",
      "Water and drop of glue or gum",
      "Twigs or brush",
    ],
    reusableMaterials: [
      "Bottle caps for palettes",
      "Frayed stick as paintbrush",
      "Scrap paper",
    ],
    experiment:
      "Paint three gradient swatches of charcoal black, turmeric gold, and earth terracotta.",
    caution: "Only use safe natural ingredients. Keep colors away from eyes.",
    category: "Creative & Nature",
    difficulty: "Beginner",
    interests: ["Drawing", "Nature", "Craft"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Gather pigment bases",
        action:
          "Collect half a spoon each of yellow turmeric, crushed barbecue charcoal, and dry red dirt.",
        materials: "3 small bottle caps or bowls",
        time: "10 min",
        alternative:
          "Crush dried hibiscus petals or coffee powder for extra shades.",
      },
      {
        title: "Mix with binder",
        action:
          "Add 3 drops of water and a tiny drop of gum or rice starch to bind the pigment.",
        materials: "Water, drop of starch or glue",
        time: "10 min",
        alternative:
          "Use pure water on textured rough cardboard if gum is unavailable.",
      },
      {
        title: "Paint a botanical study",
        action:
          "Use a frayed twig or finger to paint a leaf outline using your natural earth palette.",
        materials: "Brush or chewed twig, thick paper",
        time: "15 min",
        alternative: "Paint on dry cardboard or smooth river stones.",
      },
    ],
  },
  {
    id: "story-recording",
    title: "Record an elder's spoken memory",
    eyebrow: "Storytelling + Audio",
    description:
      "Conduct a 5-minute audio interview capturing a local tradition or childhood memory.",
    fit: "Preserves community wisdom while teaching oral history and audio clarity.",
    time: "20–30 min",
    cost: "",
    place: "Quiet room away from wind and traffic",
    needs: [
      "Phone or voice recorder",
      "Three prepared questions",
      "Quiet seating area",
    ],
    reusableMaterials: ["Phone voice recorder app", "Paper notepad"],
    experiment:
      "Record a 30-second room-noise test to check for echo before starting the interview.",
    caution:
      "Always request respectful permission before recording someone's voice.",
    category: "Communication & Culture",
    difficulty: "Beginner",
    interests: ["Storytelling", "Audio", "Teaching"],
    skills: ["Speaking", "Observing"],
    steps: [
      {
        title: "Draft 3 open questions",
        action:
          "Write 3 questions about games they played as children or how the village has changed.",
        materials: "Notepad, pen",
        time: "10 min",
        alternative:
          "Ask them about how a particular festival or craft was celebrated.",
      },
      {
        title: "Setup the recording space",
        action:
          "Sit in a soft-furnished corner with the phone mic 30 cm away at chest height.",
        materials: "Phone voice recorder",
        time: "5 min",
        alternative: "Place cushions behind the mic to absorb room echoes.",
      },
      {
        title: "Record and review",
        action:
          "Ask the questions calmly without interrupting, then listen back together.",
        materials: "Recorder app",
        time: "15 min",
        alternative: "Note down the key timestamps of their most vivid memory.",
      },
    ],
  },
  {
    id: "bottle-drip-irrigation",
    title: "Make a slow bottle drip system",
    eyebrow: "Gardening + Engineering",
    description:
      "Engineer an inverted bottle drip system that waters plant roots slowly over 24 hours.",
    fit: "Teaches fluid pressure and water conservation through household recycling.",
    time: "20–30 min",
    cost: "",
    place: "Garden bed, potted plant or tree base",
    needs: [
      "1-liter plastic bottle with cap",
      "Sewing pin or needle",
      "Water",
      "Stick for support",
    ],
    reusableMaterials: [
      "Used drinking bottle",
      "Safety pin",
      "Small wooden stick",
    ],
    experiment:
      "Count drip intervals and adjust the cap pinhole until it drips once every 3 to 5 seconds.",
    caution:
      "Handle sharp pins carefully. Keep fingers away when piercing plastic caps.",
    category: "Practical Engineering",
    difficulty: "Beginner",
    interests: ["Gardening", "Craft", "Problem-solving"],
    skills: ["Hands-on", "Problem-solving"],
    steps: [
      {
        title: "Pierce the cap",
        action:
          "Make one tiny pinhole in the center of the plastic bottle cap with a needle.",
        materials: "Plastic cap, needle or safety pin",
        time: "5 min",
        alternative:
          "Twist a small strand of cotton thread through the cap hole to regulate flow.",
      },
      {
        title: "Fill and test inverted flow",
        action:
          "Fill with water, screw the cap tight, and invert over a bowl to check the steady drip rate.",
        materials: "Water, bottle",
        time: "10 min",
        alternative:
          "Pinch the hole slightly if water streams out too quickly.",
      },
      {
        title: "Install in the soil",
        action:
          "Invert the bottle 5 cm deep into the soil next to plant roots and tie to a small stake.",
        materials: "Support stick, twine",
        time: "10 min",
        alternative:
          "Bury the bottle upright with cap holes near the bottom roots.",
      },
    ],
  },
  {
    id: "solar-drying-tray",
    title: "Make a simple solar drying tray",
    eyebrow: "Cooking + Craft",
    description:
      "Construct a ventilated mesh drying tray to preserve herbs, chilies, or fruit in the sun.",
    fit: "Combines sun thermal principles and food preservation craft.",
    time: "25–35 min",
    cost: "",
    place: "Sunny rooftop, courtyard or veranda",
    needs: [
      "Shallow cardboard box or crate",
      "Clean breathable cotton cloth",
      "Sunlight",
      "Stones or clips",
    ],
    reusableMaterials: [
      "Fruit carton",
      "Clean cotton dupatta or mesh bag",
      "Pebbles for weights",
    ],
    experiment:
      "Slice a lemon or chili thinly and track weight loss and moisture reduction after 4 hours of sun.",
    caution:
      "Ensure the cloth keeps out flies and dust completely. Dry food only in direct sunlight.",
    category: "Food Preservation",
    difficulty: "Beginner",
    interests: ["Cooking", "Craft"],
    skills: ["Hands-on", "Patience"],
    steps: [
      {
        title: "Ventilate the box",
        action:
          "Cut 4 side vents in a shallow cardboard box to allow warm airflow underneath.",
        materials: "Cardboard carton, dull scissors",
        time: "10 min",
        alternative:
          "Use a woven bamboo tray or reed basket that naturally breathes.",
      },
      {
        title: "Lay clean food slices",
        action:
          "Wash and thinly slice chilies, ginger, or mint leaves in a single spaced layer.",
        materials: "Clean plate or cutting surface",
        time: "10 min",
        alternative: "Dry whole curry leaves or basil without slicing.",
      },
      {
        title: "Cover with protective cloth",
        action:
          "Stretch a clean, thin cotton cloth over the tray and secure the edges with clips or pebbles.",
        materials: "Thin cotton cloth, 4 small pebbles",
        time: "10 min",
        alternative: "Place a sheer net vegetable bag over the tray.",
      },
    ],
  },
  {
    id: "business-local-product-idea",
    title: "Design a local product & packaging label",
    eyebrow: "Business + Design",
    description:
      "Pick a homemade or local item (pickle, herbal tea, craft, or snack) and sketch a clean product label and story.",
    fit: "Turns everyday local skills into a clear product identity you can test with friends or neighbours.",
    time: "30–40 min",
    cost: "",
    place: "Desk or kitchen table",
    needs: ["Paper or old cardboard box", "Pen or markers", "One local item for inspiration"],
    reusableMaterials: ["Blank back of an envelope", "Scrap carton paper"],
    experiment:
      "Sketch 2 label layouts on paper—one highlighting ingredients, one highlighting the maker's story—and ask 2 people which feels clearer.",
    caution: "Avoid making unverified health or medical claims on food or herbal labels.",
    category: "Business & Design",
    difficulty: "Beginner",
    interests: ["Business", "Design", "Drawing"],
    skills: ["Hands-on", "Speaking"],
    steps: [
      {
        title: "Choose one local item",
        action:
          "Pick something familiar around you—like homemade chutney, dried mint, knitted woollens, or clay diyas—and list 3 reasons people like it.",
        materials: "Paper, pen",
        time: "10 min",
        alternative: "Pick a fictional snack or drink idea if you prefer.",
      },
      {
        title: "Sketch the front label",
        action:
          "Draw a clean name, net weight/size space, and one simple hand-drawn icon that shows what is inside.",
        materials: "Paper or scrap card, pen/markers",
        time: "15 min",
        alternative: "Try a free phone design app after sketching on paper.",
      },
      {
        title: "Test clarity with 2 people",
        action:
          "Show your label to two family members or friends and ask: 'What is this, and why would someone buy it?'",
        materials: "Your draft label",
        time: "10 min",
        alternative: "Note one word or visual detail you can simplify.",
      },
    ],
  },
  {
    id: "music-ai-lyrics",
    title: "Song lyric & rhythm generator",
    eyebrow: "Music + AI",
    description:
      "Co-write song verses and syllable rhythm patterns using AI prompts and rhyme structures.",
    fit: "Explores how generative language models understand meter, cadence, and rhyme.",
    time: "25–35 min",
    cost: "",
    place: "Quiet room with Companion or AI interface",
    needs: ["Phone or computer", "One emotional theme", "Paper and pen"],
    reusableMaterials: ["Notebook for handwritten lyric drafts"],
    experiment:
      "Prompt the AI for 4 rhyming lines in AABB meter, then sing them to a steady tapped beat.",
    caution:
      "Use AI as a creative brainstorming partner; always refine lyrics with your personal voice.",
    category: "Music & AI",
    difficulty: "Beginner",
    interests: ["Music", "AI", "Writing"],
    skills: ["Speaking", "Problem-solving"],
    steps: [
      {
        title: "Define theme and syllable count",
        action:
          "Choose a theme (e.g., returning home) and set an 8-syllable per line rhythmic rule.",
        materials: "Paper, pen",
        time: "10 min",
        alternative: "Tap your foot in 4/4 time and hum a melody first.",
      },
      {
        title: "Craft an AI rhythmic prompt",
        action:
          "Ask the Companion: 'Suggest 4 rhyming lines in AABB rhyme scheme about morning rain with 8 syllables each.'",
        materials: "Companion chat",
        time: "10 min",
        alternative:
          "Request rhyming pairs in your regional language or dialect.",
      },
      {
        title: "Sing and polish the cadence",
        action:
          "Sing the lines aloud, swap awkward syllables, and finalize your opening verse.",
        materials: "Notebook",
        time: "15 min",
        alternative:
          "Record a quick 20-second voice memo to hear how the words flow.",
      },
    ],
  },
  {
    id: "guitar-audio-recording",
    title: "Record a two-track acoustic music demo",
    eyebrow: "Music + Recording",
    description:
      "Layer a steady rhythm (claps, table tap, guitar, or harmonium) with a simple melody using free phone recording.",
    fit: "Teaches multi-track timing and microphone placement with any instrument or voice you have.",
    time: "25–40 min",
    cost: "",
    place: "Quiet room with low echo",
    needs: [
      "Phone with voice recorder",
      "Voice, claps, harmonium, flute, or guitar",
      "Earphones",
    ],
    reusableMaterials: [
      "Wired earphones with mic",
      "Cushions or blanket for reducing echo",
    ],
    experiment:
      "Record 4 bars of a steady beat, play it in one earphone, and hum or play a melody over it on a second phone or app.",
    caution: "Keep earphone volume moderate to protect your hearing.",
    category: "Music & Production",
    difficulty: "Beginner",
    interests: ["Music", "Singing", "Audio"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Record steady rhythm track",
        action:
          "Record 20 seconds of a steady rhythm (table tap, dholak beat, or guitar strum) with the phone 30 cm away.",
        materials: "Phone recorder",
        time: "10 min",
        alternative:
          "Count '1-2-3-4' softly first so your tempo stays even.",
      },
      {
        title: "Listen on earphones",
        action:
          "Put in one earphone so the rhythm track does not bleed into your second recording.",
        materials: "Earphones",
        time: "5 min",
        alternative:
          "Keep one ear open so you hear both the beat and your own voice or instrument.",
      },
      {
        title: "Layer the melody overdub",
        action:
          "Record a simple vocal melody, flute line, or lead notes that fit over your rhythm track.",
        materials: "Phone recording app or free audio editor",
        time: "15 min",
        alternative:
          "Hum or whistle the melody if you do not have an instrument.",
      },
    ],
  },
  {
    id: "coding-music-sequencer",
    title: "Code a browser beat sequencer",
    eyebrow: "Coding + Music",
    description:
      "Program a 4-beat looping rhythm box in HTML and JavaScript using Web Audio API.",
    fit: "Transforms algorithmic intervals and arrays into musical percussion.",
    time: "40–50 min",
    cost: "",
    place: "Computer or phone browser sandbox",
    needs: ["Browser", "Basic text editor", "Audio speaker"],
    reusableMaterials: ["Browser Web Audio API (free built-in)"],
    experiment:
      "Generate an 80Hz bass kick sound purely using an oscillator node in 5 lines of code.",
    caution:
      "Keep computer volume at 50% before running new audio synthesizer scripts.",
    category: "Tech & Sound",
    difficulty: "Intermediate",
    interests: ["Coding", "Music"],
    skills: ["Problem-solving", "Hands-on"],
    steps: [
      {
        title: "Initialize Web Audio Context",
        action:
          "Create a simple JavaScript audio context and trigger a short 440Hz beep on a button click.",
        materials: "Code editor or online sandbox",
        time: "15 min",
        alternative:
          "Use sound audio elements with pre-recorded claps if Web Audio feels new.",
      },
      {
        title: "Build the 4-step loop",
        action:
          "Write a setInterval timer that steps through 4 beat boxes, triggering kick on 1 and snare on 3.",
        materials: "JavaScript script",
        time: "20 min",
        alternative:
          "Start with a 2-beat tick-tock loop before adding 4 steps.",
      },
      {
        title: "Add clickable step buttons",
        action:
          "Add 4 toggle buttons on the screen so you can turn beats on or off live.",
        materials: "HTML/CSS buttons",
        time: "15 min",
        alternative: "Trigger beats with keyboard spacebar and enter keys.",
      },
    ],
  },
  {
    id: "singing-audio-editing",
    title: "Record and clean a solo vocal track",
    eyebrow: "Singing + Editing",
    description:
      "Capture a clean vocal take, trim background breathing, and apply gentle equalization.",
    fit: "Develops vocal control and studio audio editing skills.",
    time: "30–40 min",
    cost: "",
    place: "Quiet corner away from fans",
    needs: [
      "Phone or laptop microphone",
      "Free audio editor (Audacity or phone app)",
      "Headphones",
    ],
    reusableMaterials: ["Pillow sound booth", "Phone voice recorder"],
    experiment:
      "Record one line with and without a light sock over the mic to test pop filter effects.",
    caution:
      "Warm up your vocal cords with gentle humming for 3 minutes before singing loud takes.",
    category: "Vocal & Production",
    difficulty: "Beginner",
    interests: ["Singing", "Editing", "Audio"],
    skills: ["Speaking", "Observing"],
    steps: [
      {
        title: "Warm up and mic setup",
        action:
          "Hum scales for 3 minutes and position the phone mic 15 cm from your lips with a thin cloth shield.",
        materials: "Phone, thin cloth or sock",
        time: "10 min",
        alternative:
          "Sing towards a wardrobe with clothes to kill room reflections.",
      },
      {
        title: "Record three vocal takes",
        action:
          "Sing the chorus of a favorite song 3 times, focusing on pitch accuracy and steady breath.",
        materials: "Audio recorder app",
        time: "15 min",
        alternative: "Record just 2 lines if full verses feel tiring.",
      },
      {
        title: "Edit and trim silence",
        action:
          "Open the best take in an editor, trim silent pauses, and remove plosive pops.",
        materials: "Free audio app",
        time: "15 min",
        alternative:
          "Use phone built-in audio trimming to keep only the cleanest section.",
      },
    ],
  },
  {
    id: "ai-writing-story",
    title: "Illustrated branching story with AI",
    eyebrow: "Writing + AI",
    description:
      "Write a choose-your-own-adventure interactive story using AI for scene branching.",
    fit: "Pairs storytelling creativity with game-like decision trees.",
    time: "30–45 min",
    cost: "",
    place: "Desk with phone or notepad",
    needs: ["Companion or AI tool", "Paper sheets or digital doc", "Pen"],
    reusableMaterials: ["Paper folded into decision cards"],
    experiment:
      "Create one dilemma where choice A leads to a forest and choice B to an abandoned mill.",
    caution:
      "Ensure the storyline remains appropriate, positive, and imaginative.",
    category: "Writing & Logic",
    difficulty: "Beginner",
    interests: ["Writing", "AI", "Storytelling"],
    skills: ["Storytelling", "Problem-solving"],
    steps: [
      {
        title: "Establish the opening crisis",
        action:
          "Write a 3-sentence hook about a character finding an unmarked wooden key in their garden.",
        materials: "Paper, pen",
        time: "10 min",
        alternative: "Ask Companion for 3 unexpected opening hooks.",
      },
      {
        title: "Generate two branching paths",
        action:
          "Prompt Companion: 'Give me two conflicting choices the character can make with this key.'",
        materials: "Companion chat",
        time: "15 min",
        alternative:
          "Branch between a cautious choice and a bold adventurous choice.",
      },
      {
        title: "Write both short endings",
        action:
          "Write a 50-word outcome for each branch and sketch a thumbnail illustration for each.",
        materials: "Paper, pencils",
        time: "15 min",
        alternative:
          "Test the story on a friend to see which path they choose.",
      },
    ],
  },
  {
    id: "coding-design-portfolio",
    title: "Build a minimalist portfolio page",
    eyebrow: "Coding + Design",
    description:
      "Design and build a clean single-page showcase of your handmade projects and skills.",
    fit: "Combines visual layout balance with modern clean semantic HTML and CSS.",
    time: "40–55 min",
    cost: "",
    place: "Desk with browser or phone preview",
    needs: [
      "Code editor or sandbox",
      "Photos or notes of your work",
      "Paper wireframe",
    ],
    reusableMaterials: ["Free hosting (GitHub Pages or local file)"],
    experiment:
      "Draft a 3-color palette (deep green, cream, terracotta) and apply to a header section.",
    caution:
      "Keep layout responsive by using percentage widths rather than fixed pixel dimensions.",
    category: "Web & Design",
    difficulty: "Beginner",
    interests: ["Coding", "Design", "Web"],
    skills: ["Hands-on", "Problem-solving"],
    steps: [
      {
        title: "Wireframe layout on paper",
        action:
          "Sketch 3 simple boxes on paper: Hero greeting, Project Grid (3 cards), and Contact line.",
        materials: "Paper, pen",
        time: "10 min",
        alternative:
          "Draw simple card wireframes directly on a phone whiteboard app.",
      },
      {
        title: "Write semantic HTML structure",
        action:
          "Code header, main, and section tags with titles and project descriptions.",
        materials: "HTML editor",
        time: "20 min",
        alternative:
          "Use a simple starter template and replace with your own projects.",
      },
      {
        title: "Style with CSS grid and colors",
        action:
          "Apply modern typography, rounded borders, and clean card shadows.",
        materials: "CSS file",
        time: "20 min",
        alternative:
          "Preview in phone browser width to verify no horizontal scrolling.",
      },
    ],
  },
  {
    id: "electronics-music-piezo",
    title: "Build a piezo contact microphone",
    eyebrow: "Electronics + Music",
    description:
      "Wire a piezo buzzer disc into a contact pickup to amplify acoustic wooden vibrations.",
    fit: "Explores piezoelectric sound transduction with low-cost components.",
    time: "30–40 min",
    cost: "",
    place: "Workbench with good lighting",
    needs: [
      "Piezo disc (from buzzer or scrap toy)",
      "Audio jack cable (3.5mm or 1/4 inch)",
      "Electrical tape",
    ],
    reusableMaterials: ["Old toy buzzer disc", "Discarded earphone cable"],
    experiment:
      "Tape the piezo to a wooden tabletop and tap gently to hear amplified acoustic thumps.",
    caution:
      "Use low-voltage signals only. Never connect any home project wires to electrical wall outlets.",
    category: "Audio Electronics",
    difficulty: "Intermediate",
    interests: ["Electronics", "Music", "Craft"],
    skills: ["Hands-on", "Problem-solving"],
    steps: [
      {
        title: "Strip audio cable wires",
        action:
          "Carefully strip the outer casing of a scrap audio cable to expose ground and signal wires.",
        materials: "Scrap audio cable, dull wire stripper or scissors",
        time: "10 min",
        alternative:
          "Twist wires firmly by hand and secure with electrical tape.",
      },
      {
        title: "Connect to piezo disc",
        action:
          "Tape the signal wire to the inner brass circle and the ground wire to the outer rim.",
        materials: "Piezo disc, electrical tape",
        time: "15 min",
        alternative:
          "Solder if an iron is available, otherwise tight mechanical tape works well.",
      },
      {
        title: "Test on an instrument",
        action:
          "Stick the pickup to an acoustic guitar top or wooden box and plug into a speaker.",
        materials: "Masking tape, small amplifier or phone mic input",
        time: "15 min",
        alternative:
          "Tap various household surfaces like metal pots or plastic buckets.",
      },
    ],
  },
  {
    id: "photo-coding-gallery",
    title: "Build a responsive photo gallery",
    eyebrow: "Photography + Coding",
    description:
      "Curate five local photographs and code a mobile-friendly grid with touch zoom cards.",
    fit: "Unites visual photography composition with CSS flexbox and responsive layout.",
    time: "35–45 min",
    cost: "",
    place: "Computer or phone code environment",
    needs: ["5 photo files", "HTML/CSS editor", "Browser"],
    reusableMaterials: ["Photos taken with phone camera"],
    experiment:
      "Code a CSS media query that switches from 1 column on mobile to 2 columns on tablet.",
    caution:
      "Compress images before uploading to prevent slow loading on mobile connections.",
    category: "Visual Tech",
    difficulty: "Beginner",
    interests: ["Photography", "Coding", "Design"],
    skills: ["Observing", "Hands-on"],
    steps: [
      {
        title: "Curate and resize 5 photos",
        action:
          "Pick 5 photos sharing a single theme (e.g. morning light) and crop to consistent 4:3 ratios.",
        materials: "Phone photo editor",
        time: "15 min",
        alternative: "Use free high-resolution sample photography.",
      },
      {
        title: "Code the responsive grid",
        action:
          "Write a CSS grid container with repeat(auto-fit, minmax(150px, 1fr)) for automatic layout.",
        materials: "HTML/CSS",
        time: "15 min",
        alternative: "Use a simple flexbox row with wrap enabled.",
      },
      {
        title: "Add caption overlays",
        action:
          "Add hover or tap captions displaying photo location, date, and camera angle notes.",
        materials: "HTML captions",
        time: "15 min",
        alternative: "Display captions directly beneath each photo card.",
      },
    ],
  },
  {
    id: "teaching-coding-flashcards",
    title: "Create an interactive quiz tool",
    eyebrow: "Teaching + Coding",
    description:
      "Code a simple flashcard web app to help classmates test their knowledge in any topic.",
    fit: "Combines instructional pedagogical design with interactive state management.",
    time: "35–45 min",
    cost: "",
    place: "Desk with browser",
    needs: ["5 question-and-answer pairs", "HTML/JS sandbox", "Notepad"],
    reusableMaterials: ["Class textbook questions"],
    experiment:
      "Code a flip state that reveals the answer when a question card is clicked.",
    caution:
      "Keep question language simple, clear, and encouraging for peer learning.",
    category: "EdTech",
    difficulty: "Beginner",
    interests: ["Teaching", "Coding"],
    skills: ["Speaking", "Problem-solving"],
    steps: [
      {
        title: "Prepare 5 educational cards",
        action:
          "Write 5 concise questions on general science, history, or grammar with single-sentence answers.",
        materials: "Notepad",
        time: "10 min",
        alternative: "Create cards for vocabulary words in English and Hindi.",
      },
      {
        title: "Build the flip card UI",
        action:
          "Write HTML cards with a hidden answer div that toggles visible on click.",
        materials: "HTML/JS",
        time: "20 min",
        alternative: "Use radio button multiple choice choices.",
      },
      {
        title: "Add score counter",
        action:
          "Add 'Got it right' and 'Try again' buttons that track correct answers out of 5.",
        materials: "JavaScript variable logic",
        time: "15 min",
        alternative: "Test the quiz with a family member or friend.",
      },
    ],
  },
  {
    id: "drawing-animation-flipbook",
    title: "Make a frame-by-frame flipbook",
    eyebrow: "Drawing + Animation",
    description:
      "Draw 24 sequential frames on the corner of a notepad to create a fluid bouncing ball animation.",
    fit: "Teaches the core animation principles of squash, stretch, and persistence of vision.",
    time: "30–45 min",
    cost: "",
    place: "Well-lit desk or table",
    needs: ["Small sticky note pad or book corner", "Pencil or fine pen"],
    reusableMaterials: ["Corner of an old notebook", "Used diary margins"],
    experiment:
      "Draw a circle flattening at the bottom and elongating as it bounces upward.",
    caution:
      "Draw lightly first so you can correct spacing before inking your final frames.",
    category: "Animation & Art",
    difficulty: "Beginner",
    interests: ["Drawing", "Animation"],
    skills: ["Hands-on", "Patience"],
    steps: [
      {
        title: "Plan the keyframes",
        action:
          "Sketch the 3 key positions on scrap paper: High peak, ground squash, and mid-air stretch.",
        materials: "Pencil, scrap paper",
        time: "10 min",
        alternative: "Animate a star blinking or a stick figure waving.",
      },
      {
        title: "Draw backwards from page end",
        action:
          "Start drawing on the very last page of the pad and draw forward so you can trace the previous page.",
        materials: "Sticky notepad, pen",
        time: "25 min",
        alternative: "Hold pages up to a bright window as a homemade lightbox.",
      },
      {
        title: "Flip and adjust timing",
        action:
          "Riffle the pages with your thumb at steady speed and add in-between frames where motion jerks.",
        materials: "Flipbook pad",
        time: "10 min",
        alternative:
          "Film the thumb flip in slow-motion video on your phone to inspect the motion.",
      },
    ],
  },
  {
    id: "business-pricing-budget",
    title: "Cost & pricing sheet for a small idea",
    eyebrow: "Business + Math",
    description:
      "Break down material costs, time, and fair pricing for a small handmade item or local service.",
    fit: "Builds real-world financial confidence using simple arithmetic on paper or a phone sheet.",
    time: "25–35 min",
    cost: "",
    place: "Any quiet table",
    needs: ["Notebook and pen", "Calculator or phone spreadsheet (optional)"],
    reusableMaterials: ["Scrap paper ledger"],
    experiment:
      "Calculate the true cost of 10 homemade samosas, stitched cloth bags, or tutoring hours—including hidden costs like fuel or packaging.",
    caution: "Treat your numbers as practice estimates rather than guaranteed profit.",
    category: "Business & Planning",
    difficulty: "Beginner",
    interests: ["Business", "Problem-solving"],
    skills: ["Problem-solving", "Organizing"],
    steps: [
      {
        title: "List every material cost",
        action:
          "Pick one item or service and write down every ingredient, supply, and transport cost needed to make 10 units.",
        materials: "Notebook, pen",
        time: "10 min",
        alternative: "Estimate rough local shop prices if exact bills are unavailable.",
      },
      {
        title: "Add your time and waste margin",
        action:
          "Estimate how many minutes it takes to make one unit, and add 10% for spoilage or mistakes.",
        materials: "Calculator or paper",
        time: "10 min",
        alternative: "Use a free phone spreadsheet template.",
      },
      {
        title: "Compare 3 possible prices",
        action:
          "Test low, fair, and premium price options and check what feels realistic in your local market.",
        materials: "Cost sheet",
        time: "10 min",
        alternative: "Ask a family member what they would expect to pay.",
      },
    ],
  },
  {
    id: "music-video-editing",
    title: "Direct a one-minute music video",
    eyebrow: "Music + Video + Editing",
    description:
      "Record an acoustic musical performance and edit dynamic cutaways synced to the beat.",
    fit: "Teaches visual pacing, camera angles, and musical synchronization in video editing.",
    time: "45–60 min",
    cost: "",
    place: "Indoors and outdoors near natural light",
    needs: [
      "Phone camera",
      "Free video editor app",
      "Musical instrument or track",
    ],
    reusableMaterials: ["Natural daylight near windows", "Phone prop stand"],
    experiment:
      "Cut between a close-up of hands and a wide portrait angle exactly on downbeat snare hits.",
    caution:
      "Prop phone securely on books or a sturdy surface to prevent drops while recording.",
    category: "Video Production",
    difficulty: "Intermediate",
    interests: ["Music", "Video", "Editing"],
    skills: ["Observing", "Hands-on"],
    steps: [
      {
        title: "Film the master performance",
        action:
          "Record one full, continuous audio/video performance of a 60-second song section.",
        materials: "Phone on steady stand, instrument",
        time: "20 min",
        alternative: "Play along to an existing audio track.",
      },
      {
        title: "Capture B-roll cutaway shots",
        action:
          "Shoot 3 close-up clips: fingers on frets/keys, face expressions, and surroundings.",
        materials: "Phone camera",
        time: "15 min",
        alternative: "Capture abstract shadows or foot taps as cutaways.",
      },
      {
        title: "Edit cuts on beat markers",
        action:
          "Align the master audio track and insert B-roll clips switching rhythmically with the beat.",
        materials: "Free phone video editor",
        time: "20 min",
        alternative:
          "Keep cuts minimal (3-4 cuts) for a calm, professional feel.",
      },
    ],
  },
  {
    id: "robotics-coding-arm",
    title: "Cardboard mechanical servo arm",
    eyebrow: "Robotics + Coding + Electronics",
    description:
      "Assemble a cardboard linkage arm and control its pivot angles with code or string pulleys.",
    fit: "Introduces kinematic joints, structural prototyping, and servo motion control.",
    time: "45–60 min",
    cost: "",
    place: "Worktable with cutting mat",
    needs: [
      "Corrugated cardboard scrap",
      "Toothpicks or split pins",
      "String or servo motor",
      "Dull scissors",
    ],
    reusableMaterials: [
      "Cereal box cardboard",
      "Thread spool string",
      "Bamboo skewers",
    ],
    experiment:
      "Create a 2-joint arm that extends outward and grips a lightweight paper cup.",
    caution:
      "Handle scissors and pivot skewers with care. Keep fingers clear of pinching joints.",
    category: "Robotics & Hardware",
    difficulty: "Intermediate",
    interests: ["Robotics", "Coding", "Electronics", "Craft"],
    skills: ["Hands-on", "Problem-solving"],
    steps: [
      {
        title: "Cut arm segments and linkages",
        action:
          "Cut two 15 cm cardboard strips and two 8 cm crossbars with aligned pivot holes.",
        materials: "Stiff cardboard, pencil, ruler, scissors",
        time: "20 min",
        alternative: "Use thick ice-cream popsicle sticks if available.",
      },
      {
        title: "Pin parallel joints",
        action:
          "Connect joints loosely with toothpicks or split paper clips so segments swing smoothly.",
        materials: "Toothpicks or wire pins",
        time: "15 min",
        alternative:
          "Secure joint ends with small drops of glue or clay beads.",
      },
      {
        title: "Test mechanical actuation",
        action:
          "Pull control strings or connect small 5V servo horns to test angle control and reach.",
        materials: "String or micro servo motor",
        time: "15 min",
        alternative:
          "Control the arm manually using a dual-lever cardboard base.",
      },
    ],
  },
  {
    id: "writing-drawing-zine",
    title: "Fold an 8-page mini zine",
    eyebrow: "Writing + Drawing",
    description:
      "Fold a single sheet of A4 paper into an 8-page illustrated booklet about a topic you care about.",
    fit: "Teaches visual layout, concise micro-writing, and independent print publishing.",
    time: "25–35 min",
    cost: "",
    place: "Flat desk or table",
    needs: ["1 sheet of plain paper", "Pen or marker", "Scissors"],
    reusableMaterials: ["Recycled printer paper or chart paper scrap"],
    experiment:
      "Fold and cut an 8-page booklet without needing any staples or glue.",
    caution:
      "Make one clean center slit cut only across the two center page segments.",
    category: "Publishing & Craft",
    difficulty: "Beginner",
    interests: ["Writing", "Drawing", "Craft"],
    skills: ["Hands-on", "Storytelling"],
    steps: [
      {
        title: "Fold the 8-grid sheet",
        action:
          "Fold an A4 paper in half 3 times to make 8 equal rectangular panels, then crease firmly.",
        materials: "1 sheet of paper",
        time: "10 min",
        alternative:
          "Use newspaper or wrapping paper for a vintage collage feel.",
      },
      {
        title: "Cut the center slit",
        action:
          "Fold in half horizontally and snip along the central vertical fold between the 4 inner panels.",
        materials: "Scissors",
        time: "5 min",
        alternative:
          "Carefully tear along a creased ruler edge if scissors are absent.",
      },
      {
        title: "Author and illustrate pages",
        action:
          "Write a cover title, 6 internal illustrated story/tip pages, and a back cover author note.",
        materials: "Pen, colored pencils",
        time: "20 min",
        alternative: "Photocopy or share your zine with a friend.",
      },
    ],
  },
  {
    id: "dance-video-study",
    title: "Slow-motion dance movement study",
    eyebrow: "Dance + Video",
    description:
      "Choreograph a 15-second expressive sequence and film it in 120fps slow-motion to study form.",
    fit: "Analyzes body posture, fluid momentum, and cinematic visual capture.",
    time: "30–40 min",
    cost: "",
    place: "Open outdoor courtyard or uncluttered room",
    needs: [
      "Phone camera with slow-motion mode",
      "Safe flat floor",
      "Comfortable clothing",
    ],
    reusableMaterials: ["Natural afternoon side-light"],
    experiment:
      "Film a spin or jump and compare leg alignment at 1x speed vs 1/4x slow motion.",
    caution:
      "Warm up ankles, knees, and wrists with circles before jumping or twisting.",
    category: "Movement & Camera",
    difficulty: "Beginner",
    interests: ["Dance", "Video"],
    skills: ["Observing", "Hands-on"],
    steps: [
      {
        title: "Choreograph 4 connected movements",
        action:
          "Design 4 fluid movements: an reach, a drop, a pivot turn, and a grounded finish.",
        materials: "Clear floor space",
        time: "15 min",
        alternative:
          "Practice traditional folk dance steps or martial arts forms.",
      },
      {
        title: "Set camera angle and light",
        action:
          "Position camera at waist height with natural window light coming from the side for dramatic depth.",
        materials: "Phone stand or shelf",
        time: "10 min",
        alternative: "Have a friend pan the camera smoothly as you move.",
      },
      {
        title: "Record and evaluate form",
        action:
          "Record in slow-motion and review hand extensions, head posture, and balance transitions.",
        materials: "Phone player",
        time: "15 min",
        alternative: "Pick one movement to re-record with greater extension.",
      },
    ],
  },
  {
    id: "craft-electronics-lantern",
    title: "Make an origami paper LED lantern",
    eyebrow: "Craft + Electronics",
    description:
      "Fold a translucent geometric paper lantern and illuminate it with a safe coin cell and LED.",
    fit: "Integrates paper folding geometry with basic low-voltage DC circuit design.",
    time: "25–35 min",
    cost: "",
    place: "Desk or work surface",
    needs: [
      "Thin white or colored paper",
      "1 white or warm LED (3V)",
      "1 CR2032 coin battery (3V)",
      "Tape",
    ],
    reusableMaterials: ["Cardboard base scrap", "Tape or paper clip switch"],
    experiment:
      "Slip the LED leads over the coin cell (long leg to positive +) and watch it glow.",
    caution:
      "Low-voltage 3V battery only. Keep small coin cells away from toddlers. Never connect to mains.",
    category: "Craft & Lighting",
    difficulty: "Beginner",
    interests: ["Craft", "Electronics", "Design"],
    skills: ["Hands-on", "Problem-solving"],
    steps: [
      {
        title: "Fold an origami waterbomb balloon",
        action:
          "Fold a square paper sheet into a 3D collapsible sphere with a small top opening hole.",
        materials: "Square paper sheet (15x15 cm)",
        time: "15 min",
        alternative:
          "Roll a simple paper cylinder or pleated lantern if origami feels tricky.",
      },
      {
        title: "Create the LED battery throwie",
        action:
          "Place the LED legs across the coin cell terminals and tape them firmly with masking tape.",
        materials: "3V LED, 3V coin cell, tape",
        time: "5 min",
        alternative:
          "Insert a small paper pull-tab between the battery and leg as an on/off switch.",
      },
      {
        title: "Assemble and illuminate",
        action:
          "Insert the glowing LED inside the paper lantern and hang it with a small thread.",
        materials: "Thread or twine",
        time: "10 min",
        alternative:
          "Place 3 lanterns together in a dark room to observe geometric light patterns.",
      },
    ],
  },
  {
    id: "business-customer-discovery",
    title: "Interview 3 people about a local need",
    eyebrow: "Business + Speaking",
    description:
      "Ask 3 neighbours, shopkeepers, or classmates what everyday hassle wastes their time, and sketch one practical fix.",
    fit: "Builds listening, empathy, and real-world problem-spotting—the first step of any strong venture.",
    time: "25–35 min",
    cost: "",
    place: "Home, neighbourhood, or college campus",
    needs: ["Small notebook and pen", "3 short questions"],
    reusableMaterials: ["Phone notes app"],
    experiment:
      "Ask 'What took longer or felt harder than it should have this week?' without pitching any solution first.",
    caution: "Be respectful of people's time and do not record or share private details without permission.",
    category: "Business & Community",
    difficulty: "Beginner",
    interests: ["Business", "Speaking", "Teaching"],
    skills: ["Speaking", "Observing"],
    steps: [
      {
        title: "Write 3 open questions",
        action:
          "Prepare 3 simple questions about daily inconveniences (e.g., transport, repairs, school notes, or local errands).",
        materials: "Notebook, pen",
        time: "5 min",
        alternative: "Keep the questions in Hindi or Punjabi for natural conversation.",
      },
      {
        title: "Have 3 short conversations",
        action:
          "Speak with 3 different people for 3–5 minutes each and note their exact words.",
        materials: "Notepad",
        time: "15 min",
        alternative: "Start with two family members and one friend.",
      },
      {
        title: "Sketch one simple idea",
        action:
          "Pick the most common frustration you heard and draw or write one low-cost way to make it easier.",
        materials: "Paper, pen",
        time: "10 min",
        alternative: "Discuss your idea with Companion to refine it.",
      },
    ],
  },
  {
    id: "cooking-video-reel",
    title: "Shoot a 60-second recipe reel",
    eyebrow: "Cooking + Video",
    description:
      "Film overhead top-down preparation shots of a simple dish and edit into a brisk social video.",
    fit: "Combines culinary staging with mobile video pacing, lighting, and sequencing.",
    time: "35–50 min",
    cost: "",
    place: "Kitchen counter near good daylight",
    needs: [
      "Phone camera",
      "Ingredients for one simple snack",
      "Clean surface",
      "Video editor app",
    ],
    reusableMaterials: ["Natural daylight", "Clean wooden cutting board"],
    experiment:
      "Film 5 clips of 3 seconds each: Ingredients, Chopping, Cooking, Plating, and Tasting.",
    caution:
      "Keep phones and hands safely away from hot stove burners and boiling oil.",
    category: "Culinary Media",
    difficulty: "Beginner",
    interests: ["Cooking", "Video", "Editing"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Prep ingredients in small bowls",
        action:
          "Arrange sliced onions, herbs, and spices neatly in small cups before filming begins.",
        materials: "Small bowls, ingredients",
        time: "15 min",
        alternative: "Arrange ingredients in small mounds on a clean tray.",
      },
      {
        title: "Film top-down action clips",
        action:
          "Shoot steady 3-second clips: dropping spices into oil, stirring, and garnish sprinkle.",
        materials: "Phone camera",
        time: "20 min",
        alternative:
          "Film from a 45-degree angle if top-down stands are unavailable.",
      },
      {
        title: "Edit with upbeat timing",
        action:
          "Trim each clip to 1.5–2 seconds and assemble a rapid, appetizing 30-second final reel.",
        materials: "Phone video app",
        time: "15 min",
        alternative: "Add simple text labels identifying each key ingredient.",
      },
    ],
  },
  {
    id: "gardening-coding-sensor",
    title: "Design a soil moisture alert system",
    eyebrow: "Gardening + Coding",
    description:
      "Design logic and a visual dashboard that tells gardeners when dry soil needs watering.",
    fit: "Connects environmental botany with computational sensor algorithms.",
    time: "30–45 min",
    cost: "",
    place: "Desk near potted plants",
    needs: ["Computer or phone sandbox", "Potted plant", "Notepad"],
    reusableMaterials: ["Paper logic chart", "Digital browser sandbox"],
    experiment:
      "Write an if/else algorithm: If moisture is below 30%, trigger an emergency water reminder.",
    caution:
      "Keep electronics and computers dry when observing wet plant soil.",
    category: "Botany & Code",
    difficulty: "Beginner",
    interests: ["Gardening", "Coding", "Problem-solving"],
    skills: ["Problem-solving", "Observing"],
    steps: [
      {
        title: "Observe soil drying patterns",
        action:
          "Check soil texture at 9 AM, 1 PM, and 6 PM and record when cracking and dryness appear.",
        materials: "Notepad, garden pot",
        time: "15 min",
        alternative:
          "Test soil dampness using a dry wooden toothpick inserted 3 cm deep.",
      },
      {
        title: "Map threshold logic",
        action:
          "Define 3 status tiers: 'Wet' (no action), 'Ideal' (healthy), and 'Dry' (water immediately).",
        materials: "Paper flow diagram",
        time: "10 min",
        alternative:
          "Add plant species factors (e.g. cacti need less water than mint).",
      },
      {
        title: "Code an interactive status widget",
        action:
          "Code a simple webpage with a slider simulating soil moisture that changes background color.",
        materials: "HTML/JS sandbox",
        time: "20 min",
        alternative: "Draft a UI mockup with alert icons for home gardeners.",
      },
    ],
  },
  {
    id: "sports-agility-circuit",
    title: "Build a 15-minute agility & footwork circuit",
    eyebrow: "Sports + Fitness",
    description:
      "Set up a low-equipment speed, balance, and quick-turn drill using chalk lines or bottles for cricket, kabaddi, or volleyball.",
    fit: "Improves coordination, reaction speed, and stamina in any small open space.",
    time: "15–25 min",
    cost: "",
    place: "Flat courtyard, ground, or park",
    needs: ["Chalk, rope, or 4 water bottles as cones", "Comfortable shoes or bare flat ground", "Water"],
    reusableMaterials: ["Empty plastic bottles weighted with sand", "Chalk or sticks"],
    experiment:
      "Time two rounds of a 4-cone zig-zag shuttle run and see how cleaner footwork cuts seconds without rushing.",
    caution: "Clear stones or wet slippery spots before running, and warm up ankles for 2 minutes first.",
    category: "Sports & Movement",
    difficulty: "Beginner",
    interests: ["Sports", "Movement"],
    skills: ["Hands-on", "Organizing"],
    steps: [
      {
        title: "Clear and mark 4 stations",
        action:
          "Check a 6-meter stretch of flat ground and place 4 bottles or chalk marks 1.5 meters apart.",
        materials: "4 bottles or chalk",
        time: "5 min",
        alternative: "Draw a hopscotch-style ladder on packed soil with a stick.",
      },
      {
        title: "Practise controlled footwork",
        action:
          "Walk through quick side-steps and zig-zag turns slowly first to lock in clean balance.",
        materials: "Marked circuit",
        time: "5 min",
        alternative: "Practise stationary high-knee marches if space is tight.",
      },
      {
        title: "Time 3 short rounds",
        action:
          "Run 3 rounds of 30 seconds with 30 seconds rest, focusing on low knees and sharp turns.",
        materials: "Phone stopwatch (optional)",
        time: "10 min",
        alternative: "Count steady breaths during rest if you have no stopwatch.",
      },
    ],
  },
  {
    id: "business-shop-poster",
    title: "Create a promotional flyer for a local skill",
    eyebrow: "Business + Design",
    description:
      "Design a clear 1-page poster or WhatsApp status card for a local tutor, tailor, repair shop, or youth sports club.",
    fit: "Combines visual layout, clear messaging, and real-world communication for local services.",
    time: "25–35 min",
    cost: "",
    place: "Desk with paper or smartphone",
    needs: ["Paper and pens, or a free phone design app", "One real or sample local service"],
    reusableMaterials: ["A4 scrap sheet", "Free mobile poster template"],
    experiment:
      "Put the 3 essentials—What it is, Who it helps, and How to contact—in the top half so anyone understands in 3 seconds.",
    caution: "Use sample contact details if you are only practising and not posting publicly.",
    category: "Business & Design",
    difficulty: "Beginner",
    interests: ["Business", "Design", "Writing"],
    skills: ["Speaking", "Hands-on"],
    steps: [
      {
        title: "Pick one local service or club",
        action:
          "Choose a real or sample skill (e.g., cycle repair, home tuition, tailoring, or evening volleyball practice).",
        materials: "Notepad",
        time: "5 min",
        alternative: "Promote a skill you or a friend want to offer.",
      },
      {
        title: "Write a 3-second headline",
        action:
          "Draft a short 4–6 word headline, 3 bullet benefits, and clear timing/location details.",
        materials: "Paper, pen",
        time: "10 min",
        alternative: "Write it in Hindi or Punjabi for local readability.",
      },
      {
        title: "Lay out the visual card",
        action:
          "Sketch a clean bordered poster on paper or build a 9:16 WhatsApp-ready graphic on your phone.",
        materials: "Markers or phone editor",
        time: "15 min",
        alternative: "Ask a friend to glance at it for 3 seconds and repeat the offer.",
      },
    ],
  },
  {
    id: "teaching-video-tutorial",
    title: "Create a 2-minute whiteboard tutorial",
    eyebrow: "Teaching + Video",
    description:
      "Break down a difficult math, science, or life concept into a simple illustrated visual video.",
    fit: "Hones educational communication, clear pacing, and instructional visual aids.",
    time: "30–45 min",
    cost: "",
    place: "Desk with white paper or slate",
    needs: [
      "Paper or small slate chalk board",
      "Thick marker or chalk",
      "Phone camera on overhead stand",
    ],
    reusableMaterials: ["Back of white cardboard", "Slate board"],
    experiment:
      "Explain a concept (like photosynthesis or fractions) in under 60 words using simple arrows.",
    caution: "Keep your hand from blocking the text while writing on camera.",
    category: "Educational Media",
    difficulty: "Beginner",
    interests: ["Teaching", "Video", "Communication"],
    skills: ["Speaking", "Observing"],
    steps: [
      {
        title: "Write a 3-point lesson plan",
        action:
          "Plan: 1) What is the problem? 2) Why does it matter? 3) Step-by-step visual solution.",
        materials: "Notepad, pen",
        time: "15 min",
        alternative:
          "Teach how to solve a common phone setting or practical life skill.",
      },
      {
        title: "Rehearse hand visual drawing",
        action:
          "Practice drawing your key diagrams and arrows so you can sketch smoothly while speaking.",
        materials: "Marker, paper",
        time: "10 min",
        alternative:
          "Pre-draw key outlines in faint pencil and trace them in bold marker during filming.",
      },
      {
        title: "Film the one-take tutorial",
        action:
          "Record phone video overhead as you draw and explain, keeping total duration under 2 minutes.",
        materials: "Phone camera",
        time: "15 min",
        alternative:
          "Show the video to a friend to see if they understand the concept immediately.",
      },
    ],
  },
  {
    id: "sports-highlight-reel",
    title: "Film & edit a 45-second sports highlight clip",
    eyebrow: "Sports + Video",
    description:
      "Record a cricket bowling drill, volleyball rally, or sprint practice on your phone and trim a crisp highlight reel.",
    fit: "Connects sports observation with framing, pacing, and mobile video storytelling.",
    time: "30–40 min",
    cost: "",
    place: "Outdoor ground or courtyard",
    needs: ["Smartphone camera", "Free mobile video editor or built-in gallery trimmer", "Friend or phone prop"],
    reusableMaterials: ["Bottle or books to prop the phone steady"],
    experiment:
      "Film one action from two angles—wide court view and close footwork—and cut them back-to-back.",
    caution: "Keep the phone safely away from the ball or running path.",
    category: "Sports & Media",
    difficulty: "Beginner",
    interests: ["Sports", "Video", "Photography"],
    skills: ["Observing", "Hands-on"],
    steps: [
      {
        title: "Set a steady camera spot",
        action:
          "Prop your phone safely on a bench or bag to frame the full movement without shaky panning.",
        materials: "Smartphone",
        time: "10 min",
        alternative: "Ask a teammate to hold the phone at chest height.",
      },
      {
        title: "Capture 4 short action clips",
        action:
          "Record 4 clean 10-second clips of serves, catches, shots, or footwork drills.",
        materials: "Phone camera",
        time: "15 min",
        alternative: "Film yourself practising shadow swings or wall passes.",
      },
      {
        title: "Trim the best 3 moments",
        action:
          "Trim out waiting time so each clip starts right as the action begins, then add a title card.",
        materials: "Phone gallery or free editor",
        time: "15 min",
        alternative: "Watch the slow-motion replay to spot one form tip.",
      },
    ],
  },
  {
    id: "electronics-craft-wearable",
    title: "Sew a light-up safety armband",
    eyebrow: "Electronics + Craft",
    description:
      "Integrate an LED circuit into fabric or elastic for a wearable night walking safety band.",
    fit: "Introduces soft circuitry, conductive paths, and wearable safety design.",
    time: "30–45 min",
    cost: "",
    place: "Sewing table or well-lit desk",
    needs: [
      "Scrap fabric or ribbon",
      "3V LED",
      "Coin battery (CR2032)",
      "Needle and conductive thread or thin wire",
    ],
    reusableMaterials: [
      "Old garment fabric scrap",
      "Scrap thin wire from headphones",
    ],
    experiment:
      "Thread thin wire along fabric edges and press to the battery to light the wrist band.",
    caution:
      "Only use 3V DC coin cell batteries. Never use high-voltage power sources on wearables.",
    category: "Wearable Tech",
    difficulty: "Intermediate",
    interests: ["Electronics", "Craft"],
    skills: ["Hands-on", "Problem-solving"],
    steps: [
      {
        title: "Cut and hem fabric armband",
        action:
          "Cut a 25 cm x 5 cm strip of sturdy fabric that comfortably wraps around your wrist or bicep.",
        materials: "Fabric scrap, scissors",
        time: "10 min",
        alternative: "Use an existing sports sweatband as your pre-made base.",
      },
      {
        title: "Stitch the circuit path",
        action:
          "Sew thin wire or conductive thread along two parallel tracks: positive lead and negative ground.",
        materials: "Needle, thin wire or thread",
        time: "20 min",
        alternative:
          "Tape wires securely inside fabric folds with double-sided tape.",
      },
      {
        title: "Mount LED and coin cell pouch",
        action:
          "Fold a small fabric pocket for the battery so closing the snap connects the circuit.",
        materials: "LED, coin cell, velcro or safety pin",
        time: "15 min",
        alternative: "Wear on evening walks to test night visibility.",
      },
    ],
  },
  {
    id: "drawing-design-poster",
    title: "Design a bold typography poster",
    eyebrow: "Drawing + Design",
    description:
      "Draw hand-lettered geometric headline letters and design a high-contrast motivational poster.",
    fit: "Explores letterform anatomy, negative space, and graphic poster hierarchy.",
    time: "25–35 min",
    cost: "",
    place: "Drawing desk or flat table",
    needs: ["Paper or card stock", "Ruler", "Pencil and black ink pen"],
    reusableMaterials: ["Packaging cardboard back", "Highlighter or marker"],
    experiment:
      "Draw one 10 cm tall letter 'M' using only straight ruler lines and 45-degree angles.",
    caution:
      "Draw light construction guidelines in pencil before committing dark ink lines.",
    category: "Graphic Design",
    difficulty: "Beginner",
    interests: ["Drawing", "Design"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Choose a punchy 3-word phrase",
        action:
          "Select an energetic phrase (e.g., 'MAKE EVERY DAY', 'START RIGHT HERE', 'CREATE AND GROW').",
        materials: "Notepad",
        time: "5 min",
        alternative: "Pick your favorite quote or lyric phrase.",
      },
      {
        title: "Rule the geometric baseline grid",
        action:
          "Draw horizontal guidelines 6 cm tall with 1 cm spacing between rows using a ruler.",
        materials: "Ruler, light pencil",
        time: "10 min",
        alternative: "Use grid notebook paper to guide letter proportions.",
      },
      {
        title: "Ink letterforms and fill contrast",
        action:
          "Ink bold chunky sans-serif letter stems and fill them solidly with black ink or markers.",
        materials: "Black pen, marker",
        time: "15 min",
        alternative:
          "Add a bold accent color to one key word for visual focus.",
      },
    ],
  },
  {
    id: "writing-audio-podcast",
    title: "Script and record a podcast pilot",
    eyebrow: "Writing + Audio",
    description:
      "Write a 3-minute conversational script exploring a fascinating topic and record a pilot episode.",
    fit: "Develops spoken communication, narrative pacing, and voice modulation.",
    time: "35–45 min",
    cost: "",
    place: "Quiet closet or cushioned corner",
    needs: ["Phone recorder", "Script notebook", "Headphones"],
    reusableMaterials: ["Blank notebook", "Phone audio app"],
    experiment:
      "Practice the 15-second opening intro 3 times to find a warm, natural conversational cadence.",
    caution:
      "Speak across the mic rather than breathing directly into it to avoid popping sounds.",
    category: "Audio Journalism",
    difficulty: "Beginner",
    interests: ["Writing", "Audio", "Communication"],
    skills: ["Speaking", "Storytelling"],
    steps: [
      {
        title: "Write an engaging script outline",
        action:
          "Structure: 1) Catchy opening question 2) Personal story 3) Surprising fact 4) Takeaway thought.",
        materials: "Paper, pen",
        time: "15 min",
        alternative:
          "Use bullet points instead of full sentences to sound spontaneous.",
      },
      {
        title: "Set up acoustic closet booth",
        action:
          "Sit near hanging clothes or soft blankets to eliminate room echo and wind noise.",
        materials: "Quiet room, cushions",
        time: "10 min",
        alternative: "Record under a light blanket for studio-grade isolation.",
      },
      {
        title: "Record the 3-minute pilot",
        action:
          "Record in one continuous take, speaking with clear energy as if talking to a trusted friend.",
        materials: "Phone recorder",
        time: "15 min",
        alternative:
          "Listen back and trim out any prolonged pauses at the start and end.",
      },
    ],
  },
  {
    id: "sports-coaching-card",
    title: "Create a beginner drill guide for a sport",
    eyebrow: "Sports + Teaching",
    description:
      "Break down one core skill (volleyball pass, cricket grip, or warm-up stretch) into a 3-step visual drill card for younger players.",
    fit: "Turns athletic experience into clear coaching and leadership skills.",
    time: "20–30 min",
    cost: "",
    place: "Desk or edge of ground",
    needs: ["Paper or cardboard", "Pen or pencil"],
    reusableMaterials: ["Old notebook page or cardboard card"],
    experiment:
      "Draw stick figures showing 'Ready stance → Contact → Follow-through' and test teaching it to a friend in 3 minutes.",
    caution: "Include a 2-minute gentle warm-up step before any fast drill.",
    category: "Sports & Coaching",
    difficulty: "Beginner",
    interests: ["Sports", "Teaching", "Drawing"],
    skills: ["Speaking", "Organizing"],
    steps: [
      {
        title: "Pick one clear technique",
        action:
          "Choose a single beginner skill—like an underhand volleyball serve, cricket stance, or badminton footwork.",
        materials: "Notebook, pen",
        time: "5 min",
        alternative: "Pick a 3-move morning stretch routine.",
      },
      {
        title: "Sketch 3 numbered cues",
        action:
          "Draw 3 simple stick-figure boxes showing feet, hands, and eyes—with 1 short cue under each.",
        materials: "Paper, pen",
        time: "10 min",
        alternative: "Use arrows to show movement direction.",
      },
      {
        title: "Test with one learner",
        action:
          "Share your card with a younger sibling or friend and ask them to try the 3 steps while you watch.",
        materials: "Your drill card",
        time: "10 min",
        alternative: "Read the cues aloud to check if anything sounds confusing.",
      },
    ],
  },
  {
    id: "coding-data-habits",
    title: "Build a habit progress chart",
    eyebrow: "Coding + Data",
    description:
      "Code an interactive daily habit tracker that calculates weekly streaks and draws progress bars.",
    fit: "Connects personal self-development with data visualization and boolean arrays.",
    time: "35–45 min",
    cost: "",
    place: "Computer or phone code sandbox",
    needs: ["Web browser", "Code sandbox or text editor", "Notepad"],
    reusableMaterials: ["Local browser storage (saves offline)"],
    experiment:
      "Code an array of 7 checkboxes and dynamically compute your percentage completion.",
    caution: "Keep code modular and save your work locally.",
    category: "Data & Code",
    difficulty: "Beginner",
    interests: ["Coding", "Problem-solving"],
    skills: ["Problem-solving"],
    steps: [
      {
        title: "Choose 3 positive habits",
        action:
          "List 3 habits to track: e.g. 'Read 15 min', 'Exercise / Drill', 'Practice instrument'.",
        materials: "Notepad",
        time: "5 min",
        alternative: "Track water intake or sleep hours.",
      },
      {
        title: "Code the 7-day checklist grid",
        action:
          "Write HTML table or flex grid with days of the week and checkbox inputs.",
        materials: "HTML/CSS",
        time: "20 min",
        alternative: "Use buttons that toggle green when tapped.",
      },
      {
        title: "Calculate streak percentage",
        action:
          "Write a JavaScript function that counts checked boxes and updates an animated CSS progress bar.",
        materials: "JavaScript",
        time: "15 min",
        alternative:
          "Store results in localStorage so your streak stays saved when refreshing.",
      },
    ],
  },
  {
    id: "photo-storytelling-essay",
    title: "Five-photo village story essay",
    eyebrow: "Photography + Storytelling",
    description:
      "Capture 5 deliberate photographs that tell the complete story of a local artisan or place.",
    fit: "Teaches documentary photojournalism: establishing, medium, detail, portrait, and closing shot.",
    time: "35–50 min",
    cost: "",
    place: "Local neighborhood, workshop or garden",
    needs: [
      "Phone camera",
      "Subject or artisan at work",
      "Notebook for captions",
    ],
    reusableMaterials: ["Natural daylight"],
    experiment:
      "Take one wide shot showing the entire room, then one macro close-up of weathered hands at work.",
    caution:
      "Always ask people respectfully before taking their photo and explain your learning project.",
    category: "Photojournalism",
    difficulty: "Beginner",
    interests: ["Photography", "Storytelling"],
    skills: ["Observing", "Storytelling"],
    steps: [
      {
        title: "Plan the 5-shot sequence",
        action:
          "1) Wide location shot 2) Portrait 3) Action shot 4) Macro tool close-up 5) Final quiet outcome.",
        materials: "Notepad, pen",
        time: "10 min",
        alternative:
          "Document a baker, carpenter, farmer, or your own sibling studying.",
      },
      {
        title: "Shoot with intentional light",
        action:
          "Move your body to find clean backgrounds and natural window light rather than using flash.",
        materials: "Phone camera",
        time: "25 min",
        alternative: "Shoot during morning or late afternoon golden hours.",
      },
      {
        title: "Write one-sentence captions",
        action:
          "Pair each photo with a concise, factual caption that provides context and human emotion.",
        materials: "Notepad",
        time: "15 min",
        alternative:
          "Assemble the photos into a digital album or photo collage.",
      },
    ],
  },
  {
    id: "robotics-craft-gripper",
    title: "Hydraulic syringe cardboard gripper",
    eyebrow: "Robotics + Craft",
    description:
      "Build an articulated cardboard claw actuated by water pressure using two plastic syringes and tubing.",
    fit: "Demonstrates Pascal's principle of fluid hydraulics through hands-on mechanical building.",
    time: "40–55 min",
    cost: "",
    place: "Worktable with a small tray for water drops",
    needs: [
      "Two plastic needleless syringes (10ml)",
      "Flexible aquarium or medical tube (30cm)",
      "Cardboard scrap",
      "Split pins or wire",
      "Water",
    ],
    reusableMaterials: [
      "Cardboard packaging",
      "Water for hydraulic fluid",
      "Paper clips for pivots",
    ],
    experiment:
      "Push plunger 1 by 2 cm and observe plunger 2 extend with equal force and distance.",
    caution:
      "Use needleless plastic syringes only. Clean up any water spills immediately.",
    category: "Hydraulics & Craft",
    difficulty: "Intermediate",
    interests: ["Robotics", "Craft", "Problem-solving"],
    skills: ["Hands-on", "Problem-solving"],
    steps: [
      {
        title: "Fill hydraulic line with water",
        action:
          "Connect the tube between both syringes and fill completely with water, removing air bubbles.",
        materials: "Two syringes, tube, bowl of water",
        time: "15 min",
        alternative:
          "Test pneumatic air pressure first before introducing water.",
      },
      {
        title: "Construct cardboard scissor claw",
        action:
          "Cut two curved cardboard jaws and connect them with a central pivot pin so they open and close.",
        materials: "Cardboard, scissors, wire pin",
        time: "20 min",
        alternative: "Use wooden craft sticks for stiffer gripper jaws.",
      },
      {
        title: "Mount cylinder to drive claw",
        action:
          "Anchor the syringe body to the arm and attach the moving plunger tip to the claw lever arm.",
        materials: "Tape, rubber band or wire",
        time: "15 min",
        alternative:
          "Use the gripper to pick up a crumpled ball of paper from 20 cm away.",
      },
    ],
  },
  {
    id: "ai-design-icons",
    title: "Vectorize an icon set with AI",
    eyebrow: "AI + Design",
    description:
      "Generate clean icon concept sketches with AI prompts and refine them into SVG vectors.",
    fit: "Teaches prompt engineering for UI design and vector graphic principles.",
    time: "30–40 min",
    cost: "",
    place: "Desk with phone or computer",
    needs: [
      "AI companion or generator",
      "Paper for sketches",
      "Vector tool or SVG code",
    ],
    reusableMaterials: ["Paper thumbnail sketches"],
    experiment:
      "Prompt for a 2-color minimalist icon of a water droplet and convert into an SVG path.",
    caution: "Keep icon line weights consistent across your entire 3-icon set.",
    category: "UI & AI Design",
    difficulty: "Beginner",
    interests: ["AI", "Design"],
    skills: ["Problem-solving", "Hands-on"],
    steps: [
      {
        title: "Sketch 3 icon concepts",
        action:
          "Sketch quick pencil outlines for 3 related app actions: Search, Bookmark, and Profile.",
        materials: "Paper, pencil",
        time: "10 min",
        alternative: "Pick 3 nature icons like Sun, Leaf, and Raindrop.",
      },
      {
        title: "Prompt AI for vector syntax",
        action:
          "Ask Companion: 'Provide a clean, valid SVG code for a minimalist leaf icon using stroke-width 2.'",
        materials: "Companion chat",
        time: "15 min",
        alternative: "Trace your paper sketch into vector design software.",
      },
      {
        title: "Inspect and customize SVG",
        action:
          "Open the SVG in a browser, change fill colors and stroke widths, and verify scalability.",
        materials: "Browser, code editor",
        time: "15 min",
        alternative: "Use the icons in your personal portfolio project.",
      },
    ],
  },
  {
    id: "dance-music-rhythm",
    title: "Percussive body rhythm routine",
    eyebrow: "Dance + Music",
    description:
      "Create a 30-second body percussion routine using stomps, chest taps, claps, and snaps.",
    fit: "Develops internal tempo, polyrhythms, and coordination without needing instruments.",
    time: "20–30 min",
    cost: "",
    place: "Open room with standing space",
    needs: [
      "Your own body",
      "Comfortable flat shoes or bare feet",
      "Quiet floor",
    ],
    reusableMaterials: ["Zero materials needed"],
    experiment:
      "Layer a chest tap on beat 1 and 3 with hand claps on beat 2 and 4 in 4/4 meter.",
    caution:
      "Tap your chest and legs lightly with relaxed hands; never slap hard.",
    category: "Body Percussion",
    difficulty: "Beginner",
    interests: ["Dance", "Music"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Establish the bass foot stomp",
        action:
          "Stomp your right foot on beat 1 and beat 3 steadily at 90 BPM while counting '1, 2, 3, 4'.",
        materials: "Floor space",
        time: "5 min",
        alternative: "March in place if stomping vibrates floorboards.",
      },
      {
        title: "Add chest tap and clap syncopation",
        action:
          "Add a gentle chest thump on '2-and' and a crisp hand clap on '4' for an infectious rhythm.",
        materials: "Hands",
        time: "15 min",
        alternative: "Tap thighs (clapping legs) for a lighter sound texture.",
      },
      {
        title: "Perform in sequence",
        action:
          "Loop the 4-beat pattern 8 times without breaking rhythm, speeding up gradually on the last 2 loops.",
        materials: "Metronome or song track",
        time: "10 min",
        alternative: "Film your hands and feet to inspect timing precision.",
      },
    ],
  },
  {
    id: "tech-mobile-budget-sheet",
    title: "Build a personal monthly expense tracker",
    eyebrow: "Tech + Math",
    description:
      "Track pocket money, bus fares, recharge, and study or project expenses using a simple paper ledger or free phone sheet.",
    fit: "Turns everyday money awareness into a practical digital or paper habit.",
    time: "20–30 min",
    cost: "",
    place: "Desk or anywhere with a phone",
    needs: ["Notebook and pen, or free spreadsheet app on phone"],
    reusableMaterials: ["Ruled notebook page"],
    experiment:
      "Log every expense from the last 5 days into 3 buckets—Essentials, Study/Projects, and Extras—and see which surprised you.",
    caution: "Keep personal financial notes private on your own device or notebook.",
    category: "Practical Tech",
    difficulty: "Beginner",
    interests: ["Business", "Tech", "Problem-solving"],
    skills: ["Organizing", "Problem-solving"],
    steps: [
      {
        title: "Create 4 simple columns",
        action:
          "Set up Date, Item, Category, and Amount columns in a notebook or free mobile spreadsheet.",
        materials: "Paper or phone app",
        time: "5 min",
        alternative: "Use a simple 3-line daily note on your phone.",
      },
      {
        title: "Record the past 5 days",
        action:
          "Write down small daily spends like snacks, bus tickets, stationery, or mobile recharge.",
        materials: "Expense sheet",
        time: "10 min",
        alternative: "Start fresh from today if you don't recall past spends.",
      },
      {
        title: "Total each category",
        action:
          "Add up each bucket (or use a simple SUM formula in a spreadsheet) to spot one easy saving.",
        materials: "Calculator or spreadsheet",
        time: "10 min",
        alternative: "Circle your highest non-essential spend.",
      },
    ],
  },
  {
    id: "tech-ai-study-helper",
    title: "Test AI prompts for learning a tough topic",
    eyebrow: "Tech + AI",
    description:
      "Experiment with asking an AI assistant to explain a tricky science, math, or life concept using everyday examples, then check it yourself.",
    fit: "Builds smart AI prompting and fact-checking habits for self-directed learning.",
    time: "20–30 min",
    cost: "",
    place: "Any quiet spot with phone",
    needs: ["Smartphone with Companion or AI chat", "Textbook or topic you find tricky", "Notebook"],
    reusableMaterials: ["Paper notes to verify answers"],
    experiment:
      "Ask the same question twice—once simply, and once saying 'Explain using an everyday farm or kitchen example'—and compare clarity.",
    caution: "AI can make mistakes. Always cross-check formulas, dates, or medical/safety facts with a textbook or teacher.",
    category: "AI & Learning",
    difficulty: "Beginner",
    interests: ["AI", "Tech", "Teaching"],
    skills: ["Speaking", "Problem-solving"],
    steps: [
      {
        title: "Pick one confusing concept",
        action:
          "Choose a topic from school, college, or daily life (like solar voltage, crop rotation, or compound interest).",
        materials: "Notebook",
        time: "5 min",
        alternative: "Ask about a skill you want to understand better.",
      },
      {
        title: "Compare two prompt styles",
        action:
          "Ask Companion for a 3-sentence everyday analogy, then ask for 2 quick check-yourself questions.",
        materials: "Companion chat",
        time: "10 min",
        alternative: "Write your own analogy on paper if offline.",
      },
      {
        title: "Verify one key fact",
        action:
          "Check the AI's explanation against your textbook or a trusted person and note any correction.",
        materials: "Book or notes",
        time: "10 min",
        alternative: "Summarize the verified idea in 2 lines in your own words.",
      },
    ],
  },
  {
    id: "cooking-science-ferment",
    title: "Ferment natural ginger soda pop",
    eyebrow: "Cooking + Science",
    description:
      "Capture wild yeast on ginger peel to brew a bubbly, probiotic ginger soda at room temperature.",
    fit: "Explores microbiology, fermentation chemistry, and traditional food preservation.",
    time: "20 min prep + 3 days ferment",
    cost: "",
    place: "Kitchen counter away from direct sun",
    needs: [
      "Fresh ginger with peel",
      "Sugar",
      "Water",
      "Clean glass jar with lid",
    ],
    reusableMaterials: ["Reused glass jam jar", "Kitchen water"],
    experiment:
      "Feed your ginger bug one spoon of sugar daily and watch natural carbon dioxide bubbles form.",
    caution:
      "Do not seal bottles air-tight during warm fermentation to avoid excessive pressure build-up.",
    category: "Culinary Science",
    difficulty: "Beginner",
    interests: ["Cooking", "Science", "Nature"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Start the ginger bug starter",
        action:
          "Dice 1 tablespoon of unpeeled ginger, mix with 1 tablespoon sugar and 1 cup water in a jar.",
        materials: "Glass jar, ginger, sugar, water",
        time: "10 min",
        alternative:
          "Keep the peel on because wild yeast lives on the skin of fresh roots.",
      },
      {
        title: "Feed daily for 3 days",
        action:
          "Add 1 teaspoon of ginger and sugar each day and stir until fizzy white bubbles appear on top.",
        materials: "Sugar, ginger",
        time: "5 min daily",
        alternative:
          "Smell the starter: it should smell pleasantly sweet, spicy, and slightly yeasty.",
      },
      {
        title: "Brew sparkling ginger soda",
        action:
          "Strain 1/4 cup of the active liquid into 3 cups of sweet tea or fruit juice and chill.",
        materials: "Strainer, sweet tea or lemon water",
        time: "15 min",
        alternative: "Enjoy with a squeeze of fresh lemon over ice.",
      },
    ],
  },
  {
    id: "video-animation-clay",
    title: "Stop-motion clay morph clip",
    eyebrow: "Video + Animation",
    description:
      "Sculpt a lump of dough or clay and animate it transforming into a creature frame-by-frame.",
    fit: "Combines 3D sculptural tactile craft with frame-by-frame filmmaking.",
    time: "35–50 min",
    cost: "",
    place: "Table with steady overhead lamp",
    needs: [
      "Modeling clay, dough or plasticine",
      "Phone camera with stop-motion app",
      "Phone stand or books",
    ],
    reusableMaterials: [
      "Homemade flour-salt playdough",
      "Books for phone stand",
    ],
    experiment:
      "Capture 12 frames moving clay 2 millimeters between photos to create 1 second of fluid motion.",
    caution:
      "Keep camera locked completely still; even tiny bumps break the illusion of movement.",
    category: "Stop-Motion Art",
    difficulty: "Beginner",
    interests: ["Video", "Animation", "Drawing"],
    skills: ["Hands-on", "Patience"],
    steps: [
      {
        title: "Sculpt base clay shapes",
        action:
          "Roll a smooth sphere of clay and prepare a flat piece of colored card for your stage floor.",
        materials: "Clay, flat cardboard stage",
        time: "10 min",
        alternative:
          "Make quick homemade flour, salt, and water dough if clay is not available.",
      },
      {
        title: "Lock down your phone camera",
        action:
          "Clamp your phone securely with books or tape so it cannot vibrate when pressing capture.",
        materials: "Phone stand or books",
        time: "10 min",
        alternative:
          "Use phone timer or headphone volume buttons to trigger shutter without touching.",
      },
      {
        title: "Animate 24 frames",
        action:
          "Morph the ball slightly into a snail or face, snapping a picture after every small 2mm adjustment.",
        materials: "Stop-motion app or camera",
        time: "20 min",
        alternative:
          "Play back at 12 frames per second to see your clay come alive.",
      },
    ],
  },
  {
    id: "teaching-design-infographic",
    title: "Design an infographic cheat sheet",
    eyebrow: "Teaching + Design",
    description:
      "Distill a complicated skill (like bicycle puncture repair) into a clean, visual 1-page visual guide.",
    fit: "Teaches visual information architecture, layout hierarchy, and educational clarity.",
    time: "30–40 min",
    cost: "",
    place: "Desk with paper and markers",
    needs: ["A4 paper or cardboard", "Color pens or highlighters", "Ruler"],
    reusableMaterials: ["Back of clean packaging cardboard"],
    experiment:
      "Break a complex task down into 4 numbered steps, each with an icon and fewer than 10 words.",
    caution:
      "Keep drawings clean and bold so they remain legible from 1 meter away.",
    category: "Visual Communication",
    difficulty: "Beginner",
    interests: ["Teaching", "Design", "Communication"],
    skills: ["Speaking", "Hands-on"],
    steps: [
      {
        title: "Select an essential practical skill",
        action:
          "Pick a skill you know well: fixing a bicycle chain, stitching a button, or tying 3 sturdy knots.",
        materials: "Notepad",
        time: "10 min",
        alternative: "Diagram safe battery storage or seedling transplanting.",
      },
      {
        title: "Draw a 4-quadrant layout",
        action:
          "Divide your sheet into 4 numbered boxes with bold borders and space for title icons.",
        materials: "Paper, ruler, pencil",
        time: "10 min",
        alternative:
          "Use vertical flowchart layout with downward connector arrows.",
      },
      {
        title: "Illustrate and label steps",
        action:
          "Draw a clean visual in each box with an action verb header (e.g., '1. CLEAN', '2. APPLY', '3. PRESS').",
        materials: "Colored pens, markers",
        time: "15 min",
        alternative: "Post your sheet near a community workshop or study area.",
      },
    ],
  },
  {
    id: "community-skill-map",
    title: "Map skills & mentors around you",
    eyebrow: "Speaking + Community",
    description:
      "List 5 people in your village, neighbourhood, or college who know useful trades or arts, and prepare one curious question for each.",
    fit: "Connects you with real-world mentors right around you—tailors, mechanics, farmers, artists, or teachers.",
    time: "20–30 min",
    cost: "",
    place: "Home or neighbourhood",
    needs: ["Notebook and pen"],
    reusableMaterials: ["Phone notes app"],
    experiment:
      "Map 5 local people by skill and pick one person you could politely observe or ask a 5-minute question this week.",
    caution: "Always ask politely before watching someone work, and stay clear of machinery or tools.",
    category: "Community & Learning",
    difficulty: "Beginner",
    interests: ["Teaching", "Business", "Speaking"],
    skills: ["Speaking", "Observing"],
    steps: [
      {
        title: "List 5 local skill-holders",
        action:
          "Write down 5 people nearby who know something practical—like bike repair, tailoring, organic farming, music, or accounting.",
        materials: "Notebook, pen",
        time: "10 min",
        alternative: "Include relatives, seniors at college, or shopkeepers.",
      },
      {
        title: "Write one curious question each",
        action:
          "Next to each name, write one respectful question (e.g., 'How did you learn this?' or 'What mistake do beginners make?').",
        materials: "Notebook",
        time: "10 min",
        alternative: "Practice asking the question aloud first.",
      },
      {
        title: "Plan one 5-minute chat",
        action:
          "Choose one person from your list to greet and ask your question this week.",
        materials: "Your skill map",
        time: "5 min",
        alternative: "Start with a family elder or neighbour you already know.",
      },
    ],
  },
  {
    id: "tech-interactive-story-game",
    title: "Build a mobile choice story in HTML",
    eyebrow: "Coding + Writing",
    description:
      "Create a 3-choice interactive story webpage that runs completely offline in any phone or computer browser.",
    fit: "Merges storytelling with clickable buttons and basic web logic without needing heavy tools.",
    time: "30–45 min",
    cost: "",
    place: "Phone text editor or computer",
    needs: ["Free text editor", "Web browser", "Paper for story map"],
    reusableMaterials: ["Single offline .html file"],
    experiment:
      "Write one opening scene with 2 clickable buttons that show different outcomes using simple HTML & JavaScript.",
    caution: "Save your .html file clearly so you can reopen and test edits easily.",
    category: "Creative Tech",
    difficulty: "Beginner",
    interests: ["Coding", "Writing", "Gaming"],
    skills: ["Storytelling", "Problem-solving"],
    steps: [
      {
        title: "Sketch 3 connected scenes",
        action:
          "Draw a start scene on paper with two choices ('Take the hill path' vs 'Ask the shopkeeper') leading to two endings.",
        materials: "Paper, pen",
        time: "10 min",
        alternative: "Base it on a local mystery, road trip, or cricket match.",
      },
      {
        title: "Write the HTML & buttons",
        action:
          "Create a simple .html file with a heading, a paragraph, and two `<button>` tags that update the text on click.",
        materials: "Text editor",
        time: "15 min",
        alternative: "Draft the full choice flow on paper cards first if offline.",
      },
      {
        title: "Playtest on a phone",
        action:
          "Open your HTML file in a mobile browser and let a friend tap through both endings.",
        materials: "Phone browser",
        time: "10 min",
        alternative: "Add one extra choice branch based on their reaction.",
      },
    ],
  },
  {
    id: "repair-bicycle-safety-check",
    title: "Run a 5-point bicycle care & safety check",
    eyebrow: "Repair + Practical",
    description:
      "Inspect tire air, brake grip, chain tension, bell, and reflectors on a family bicycle and clean moving parts.",
    fit: "Builds everyday mechanical confidence and keeps daily transport safe and smooth.",
    time: "20–30 min",
    cost: "",
    place: "Courtyard or shaded porch",
    needs: ["A bicycle", "Old cloth rag", "Air pump or machine oil (if available)"],
    reusableMaterials: ["Scrap cotton cloth"],
    experiment:
      "Spin both wheels while listening closely—spot one rubbing brake pad or dry chain link and learn why it happens.",
    caution: "Keep fingers away from spinning spokes and chainrings. Ask an experienced adult before loosening axle nuts.",
    category: "Repair & Mechanics",
    difficulty: "Beginner",
    interests: ["Repair", "Craft", "Sports"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Check tires and brakes",
        action:
          "Press both tires with your thumb to check firmness, and squeeze both brake levers to confirm they stop the wheel.",
        materials: "Bicycle",
        time: "5 min",
        alternative: "Pump tires gently if they feel soft.",
      },
      {
        title: "Wipe the chain and rims",
        action:
          "Hold a dry cloth around the lower chain while pedalling backwards slowly to wipe off grit and dust.",
        materials: "Old cloth rag",
        time: "10 min",
        alternative: "Wipe mud off wheel rims so brakes grip better.",
      },
      {
        title: "Check bell, seat, and reflectors",
        action:
          "Test the bell, confirm the seat does not twist, and wipe dust off front and rear reflectors.",
        materials: "Cloth",
        time: "5 min",
        alternative: "Make a short checklist of anything that needs a cycle shop visit.",
      },
    ],
  },
  {
    id: "drawing-ai-digital-art",
    title: "Refine sketches with AI styles",
    eyebrow: "Drawing + AI",
    description:
      "Sketch a line drawing by hand and guide AI image prompts to render it in watercolor or digital 3D.",
    fit: "Combines foundational hand-drawing confidence with modern generative image stylization.",
    time: "25–35 min",
    cost: "",
    place: "Desk with drawing materials and phone",
    needs: [
      "Paper and dark pencil or marker",
      "Phone camera",
      "Companion or generative image tool",
    ],
    reusableMaterials: ["Paper sketch", "Phone camera"],
    experiment:
      "Take a high-contrast photo of your line sketch and describe it with a 'warm watercolor style' prompt.",
    caution:
      "Retain your original hand drawings as your authentic creative signature.",
    category: "Digital Arts & AI",
    difficulty: "Beginner",
    interests: ["Drawing", "AI", "Design"],
    skills: ["Hands-on", "Observing"],
    steps: [
      {
        title: "Draw a clean bold outline",
        action:
          "Draw a simple object (a tree, bird, or coffee mug) in bold dark ink with minimal shading.",
        materials: "Paper, black pen",
        time: "15 min",
        alternative:
          "Keep lines connected and clear so vision models identify shapes easily.",
      },
      {
        title: "Photograph in even daylight",
        action:
          "Snap a flat, well-lit photo of the sketch directly from above without casting hand shadows.",
        materials: "Phone camera",
        time: "5 min",
        alternative: "Increase contrast slightly in your phone photo editor.",
      },
      {
        title: "Explore AI stylistic rendering",
        action:
          "Upload into Companion and ask: 'What colors, textures, and shading styles would bring this sketch to life?'",
        materials: "Companion chat",
        time: "15 min",
        alternative:
          "Use the AI suggestions to color your physical sketch with real watercolor or pencils.",
      },
    ],
  },
]
