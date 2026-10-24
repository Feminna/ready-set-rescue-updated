export interface Lesson {
  id: string;
  title: string;
  category: "Natural hazards" | "Household" | "Community" | "Communication" | "Health";
  summary: string;
  actions: string[];
  mistakes: string[];
  check: { question: string; options: string[]; answer: number; why: string };
  resource?: { label: string; url: string };
}

const NDMA = { label: "NDMA — Do's and Don'ts", url: "https://ndma.gov.in/" };

export const LESSONS: Lesson[] = [
  {
    id: "floods", title: "Floods", category: "Natural hazards",
    summary: "Floods can rise quickly after heavy rain. Moving away from water early is the safest choice.",
    actions: ["Know if your area floods and where higher ground is", "Keep important papers in a waterproof bag", "Move to higher ground when officials advise", "Switch off electricity at the main if water may enter, only if safe"],
    mistakes: ["Walking or driving through floodwater", "Waiting until water is at the door to leave", "Touching electrical equipment while wet"],
    check: { question: "A flooded road looks shallow. Should you cross it?", options: ["Yes, carefully", "No — find another route"], answer: 1, why: "Depth and current are hard to judge; roads can be washed away beneath the water." },
    resource: NDMA,
  },
  {
    id: "cyclones", title: "Cyclones", category: "Natural hazards",
    summary: "Cyclones bring strong winds, heavy rain and storm surge along coasts.",
    actions: ["Follow official cyclone bulletins", "Secure loose objects outdoors", "Charge phones and keep a battery radio", "Evacuate to a cyclone shelter if advised"],
    mistakes: ["Going outside during the calm 'eye'", "Sharing unverified forecasts", "Staying near windows during strong winds"],
    check: { question: "The wind suddenly stops mid-cyclone. You should…", options: ["Stay sheltered until the official all-clear", "Go out to check damage"], answer: 0, why: "The calm may be the eye; winds can return suddenly." },
    resource: { label: "IMD Cyclone information", url: "https://mausam.imd.gov.in/" },
  },
  {
    id: "fire", title: "Fire", category: "Household",
    summary: "Fire spreads fast and smoke is dangerous. Get out, stay out, and call for help.",
    actions: ["Know two ways out of each room", "Pick an outside meeting point", "Stay low under smoke", "Keep exits clear of clutter"],
    mistakes: ["Going back inside for belongings", "Using lifts during a fire", "Opening a hot door"],
    check: { question: "A door handle feels hot. What do you do?", options: ["Open it quickly", "Keep it closed and use another exit"], answer: 1, why: "Heat may mean fire on the other side." },
    resource: NDMA,
  },
  {
    id: "earthquakes", title: "Earthquakes", category: "Natural hazards",
    summary: "Earthquakes strike without warning. Protect yourself from falling objects.",
    actions: ["Drop, Cover and Hold On", "Secure heavy furniture to walls", "Stay away from windows and glass", "Expect aftershocks"],
    mistakes: ["Running outside during shaking", "Using lifts afterwards", "Standing under hanging objects"],
    check: { question: "During shaking indoors, you should…", options: ["Drop, Cover and Hold On", "Run down the stairs"], answer: 0, why: "Moving during shaking increases injury risk from falling objects." },
    resource: NDMA,
  },
  {
    id: "heatwaves", title: "Heatwaves", category: "Health",
    summary: "Extreme heat can cause heat exhaustion and heatstroke, especially in older people and children.",
    actions: ["Drink water regularly, even if not thirsty", "Avoid strenuous activity at midday", "Wear light, loose clothing", "Check on older neighbours"],
    mistakes: ["Leaving anyone in a parked vehicle", "Relying on sugary drinks", "Ignoring dizziness or confusion"],
    check: { question: "Best time for outdoor work in a heatwave?", options: ["Early morning or evening", "Midday"], answer: 0, why: "Temperatures are lower outside peak afternoon hours." },
    resource: NDMA,
  },
  {
    id: "lightning", title: "Lightning", category: "Natural hazards",
    summary: "If you hear thunder, lightning is close enough to strike.",
    actions: ["Go indoors or into a hard-top vehicle", "Stay away from tall isolated trees", "Avoid water and metal fences", "Wait 30 minutes after the last thunder"],
    mistakes: ["Sheltering under a lone tree", "Swimming during a storm", "Using wired phones during strikes"],
    check: { question: "Thunder rumbles while you're in an open field. You…", options: ["Shelter under the tallest tree", "Move to a building or car quickly"], answer: 1, why: "Tall isolated objects attract lightning." },
    resource: { label: "Damini lightning app (IMD/IITM)", url: "https://play.google.com/store/apps/details?id=com.lightening.live.damini" },
  },
  {
    id: "communication", title: "Emergency Communication", category: "Communication",
    summary: "Verified information saves lives; rumours cost them.",
    actions: ["Follow official channels and SACHET alerts", "Agree a family contact person", "Keep messages short to save network capacity", "Know India's emergency number 112"],
    mistakes: ["Forwarding unverified messages", "Making non-urgent calls during disasters", "Draining your phone battery"],
    check: { question: "Before sharing an alert, you should…", options: ["Verify its source", "Share fast — speed matters most"], answer: 0, why: "False alerts spread panic and confusion." },
    resource: { label: "SACHET — official alerts", url: "https://sachet.ndma.gov.in/" },
  },
  {
    id: "household", title: "Household Preparedness", category: "Household",
    summary: "A kit and a plan turn panic into practice.",
    actions: ["Build a go-bag with water, food, medicines and documents", "Make a family plan with meeting points", "Review your kit every six months", "Include needs of infants, elders and pets"],
    mistakes: ["Letting medicines expire in the kit", "Keeping only one copy of documents", "Forgetting chargers and cash"],
    check: { question: "How often should you check your emergency kit?", options: ["Every few years", "About every six months"], answer: 1, why: "Food, water, batteries and medicines expire." },
    resource: { label: "Indian Red Cross Society", url: "https://www.indianredcross.org/" },
  },
  {
    id: "community", title: "Community Support", category: "Community",
    summary: "Neighbours are often the first helpers. Preparedness is something we do together.",
    actions: ["Know who nearby may need extra help", "Share verified information", "Volunteer through recognised organisations", "Respect people's dignity and choices"],
    mistakes: ["Self-deploying into danger zones", "Collecting donations people don't need", "Excluding anyone from help"],
    check: { question: "Best way to volunteer during a disaster?", options: ["Go alone into the affected area", "Join a recognised organisation like the Red Cross"], answer: 1, why: "Organised volunteers are trained, coordinated and safer." },
    resource: { label: "IFRC — Humanitarian principles", url: "https://www.ifrc.org/who-we-are/international-red-cross-and-red-crescent-movement/fundamental-principles" },
  },
  {
    id: "first-aid", title: "First-Aid Awareness", category: "Health",
    summary: "Basic first aid helps until trained responders arrive. Training courses build real confidence.",
    actions: ["Check the scene is safe first", "Call for help early", "Apply firm pressure to bleeding with a clean cloth", "Take a certified first-aid course"],
    mistakes: ["Moving an injured person unnecessarily", "Giving food or water to someone unconscious", "Putting home remedies on burns"],
    check: { question: "Before helping an injured person, you should…", options: ["Check the area is safe", "Rush in immediately"], answer: 0, why: "Your own safety comes first so you don't become a second casualty." },
    resource: { label: "Indian Red Cross — First aid", url: "https://www.indianredcross.org/" },
  },
];
