import type { StoryId } from "@/store/game";

export type Speaker = "Mira" | "Theo" | "Asha" | "Pip" | "Elder Rowan" | "Narrator";

export interface StoryNode {
  id: string;
  speaker: Speaker;
  text: string;
  scene: "rain" | "home" | "night" | "square";
  feedback?: { good: boolean; text: string };
  choices?: { text: string; next: string }[];
  next?: string;
  ending?: string;
}

export interface Story {
  id: StoryId;
  title: string;
  blurb: string;
  start: string;
  nodes: Record<string, StoryNode>;
}

export const SPEAKERS: Record<Speaker, { color: string; trait: string }> = {
  Mira: { color: "var(--rose)", trait: "curious resident" },
  Theo: { color: "var(--butter)", trait: "supply organizer" },
  Asha: { color: "var(--sage)", trait: "community volunteer" },
  Pip: { color: "var(--peach)", trait: "playful companion" },
  "Elder Rowan": { color: "var(--water)", trait: "thoughtful storyteller" },
  Narrator: { color: "var(--parchment-edge)", trait: "" },
};

export const STORIES: Story[] = [
  {
    id: "rainy-evening",
    title: "The Rainy Evening",
    blurb: "Mira receives a flood warning and must prepare responsibly.",
    start: "s1",
    nodes: {
      s1: { id: "s1", speaker: "Narrator", scene: "rain", text: "Rain has drummed on Kindred Valley's roofs all afternoon. The river is swelling.", next: "s2" },
      s2: { id: "s2", speaker: "Mira", scene: "rain", text: "Two messages just arrived! One is from the district disaster authority. The other is a forward saying 'DAM BROKEN, RUN NOW!!!' with no name.", choices: [
        { text: "Check the official message and the authority's website", next: "s3a" },
        { text: "Panic and forward the scary message to everyone", next: "s3b" },
      ] },
      s3a: { id: "s3a", speaker: "Elder Rowan", scene: "rain", text: "Wise. The official warning says: 'Flood alert. Residents of low-lying areas prepare to move to higher ground by 9 pm.'", feedback: { good: true, text: "Verifying with official sources prevents panic and gives you accurate instructions." }, next: "s4" },
      s3b: { id: "s3b", speaker: "Asha", scene: "rain", text: "Mira, wait! Half the village is now running into the rain in the dark. That message wasn't real.", feedback: { good: false, text: "Unverified forwards spread panic. Always check official channels first." }, next: "s3c" },
      s3c: { id: "s3c", speaker: "Mira", scene: "rain", text: "You're right. I'll post a correction and read the official alert instead.", next: "s3a" },
      s4: { id: "s4", speaker: "Pip", scene: "home", text: "*Pip drops Mira's go-bag at her feet and wags its tail.*", choices: [
        { text: "Check the bag: water, medicines, torch, documents, Pip's food", next: "s5a" },
        { text: "Leave the bag — pack the TV instead", next: "s5b" },
      ] },
      s5a: { id: "s5a", speaker: "Theo", scene: "home", text: "That's a well-packed bag! Don't forget to charge your phone now while there's power.", feedback: { good: true, text: "A ready go-bag with essentials — including for pets — saves crucial time." }, next: "s6" },
      s5b: { id: "s5b", speaker: "Theo", scene: "home", text: "Mira, a TV won't keep you safe. Let's swap it for water and your medicines.", feedback: { good: false, text: "Take essentials, not valuables. Belongings can be replaced; people can't." }, next: "s5a" },
      s6: { id: "s6", speaker: "Mira", scene: "rain", text: "It's 8 pm. The quickest path to the hill crosses a flooded lane. The longer road stays dry.", choices: [
        { text: "Take the longer dry road", next: "s7a" },
        { text: "Wade through the flooded lane — it's faster", next: "s7b" },
        { text: "Knock on Grandma Lin's door first, then take the dry road", next: "s7c" },
      ] },
      s7a: { id: "s7a", speaker: "Narrator", scene: "square", text: "Mira reaches the hill shelter safely, where Asha is welcoming families.", feedback: { good: true, text: "Avoiding floodwater, even if slower, is always the safer route." }, ending: "safe" },
      s7b: { id: "s7b", speaker: "Asha", scene: "rain", text: "The current tugs at Mira's knees. Asha calls out from the bank: 'Turn back! Take the road!' Mira carefully retreats.", feedback: { good: false, text: "Even shallow moving water can sweep you away. Turn around, don't drown." }, next: "s6" },
      s7c: { id: "s7c", speaker: "Elder Rowan", scene: "square", text: "Mira and Grandma Lin arrive together on the dry road. 'A little kindness can save a whole village,' Rowan smiles.", feedback: { good: true, text: "Checking on a neighbour — while staying safe — is preparedness and humanity together." }, ending: "kind" },
    },
  },
  {
    id: "missing-lantern",
    title: "The Missing Lantern",
    blurb: "A power outage darkens the valley. Neighbors must work together safely.",
    start: "m1",
    nodes: {
      m1: { id: "m1", speaker: "Narrator", scene: "night", text: "Click. Every light in Kindred Valley goes out at once. Somewhere, Pip whimpers.", next: "m2" },
      m2: { id: "m2", speaker: "Theo", scene: "night", text: "Power's out across the valley. We need light. What should we use?", choices: [
        { text: "Battery torches and the lanterns from the kit", next: "m3a" },
        { text: "Lots of candles all over the wooden house", next: "m3b" },
      ] },
      m3a: { id: "m3a", speaker: "Theo", scene: "night", text: "Torches on! Safe, bright, and no fire risk.", feedback: { good: true, text: "Battery lights are safer than open flames during outages." }, next: "m4" },
      m3b: { id: "m3b", speaker: "Asha", scene: "night", text: "Careful! A curtain nearly caught fire. Let's use torches instead.", feedback: { good: false, text: "Candles cause many house fires during outages. Use battery lights where possible." }, next: "m3a" },
      m4: { id: "m4", speaker: "Mira", scene: "night", text: "Old Mr. Banerjee's oxygen machine needs electricity. And the village lantern is missing from the square!", choices: [
        { text: "Check on Mr. Banerjee first and contact the health helpline", next: "m5a" },
        { text: "Search for the lantern first — it's tradition", next: "m5b" },
      ] },
      m5a: { id: "m5a", speaker: "Asha", scene: "night", text: "He has a backup battery for two hours. I've called the helpline; they're arranging support.", feedback: { good: true, text: "People who rely on powered medical equipment are a top priority in outages." }, next: "m6" },
      m5b: { id: "m5b", speaker: "Elder Rowan", scene: "night", text: "Traditions can wait, child. People come first.", feedback: { good: false, text: "Prioritise people's safety and medical needs over objects." }, next: "m5a" },
      m6: { id: "m6", speaker: "Pip", scene: "night", text: "*Pip trots off and returns with the missing lantern — it had rolled under the bench!*", next: "m7" },
      m7: { id: "m7", speaker: "Theo", scene: "night", text: "A rumour is spreading that power will be off for a week. What should we tell people?", choices: [
        { text: "Share only updates from the electricity board", next: "m8a" },
        { text: "Repeat the rumour so people are ready", next: "m8b" },
      ] },
      m8a: { id: "m8a", speaker: "Narrator", scene: "square", text: "The official update says power returns by morning. Neighbors share torches and stories by the lantern until dawn.", feedback: { good: true, text: "Sharing verified information keeps communities calm and coordinated." }, ending: "together" },
      m8b: { id: "m8b", speaker: "Mira", scene: "night", text: "People start hoarding batteries from the shop… maybe we should check the real update first.", feedback: { good: false, text: "Rumours lead to panic buying and unfairness." }, next: "m7" },
    },
  },
];
