export type SideQuestZone = "puzzle" | "arcade";

export const sideQuestZones: { id: SideQuestZone; label: string; note: string }[] = [
  { id: "puzzle", label: "Daily puzzle", note: "A fresh set of word puzzles every day." },
  { id: "arcade", label: "The Pointless Arcade", note: "Built for a Useless Projects competition. Luck beats skill." },
];

export type SideQuest = {
  id: string;
  zone: SideQuestZone;
  title: string;
  tagline: string;
  /** Short how-to-play steps, shown on the start screen and from the player's help button. */
  howTo: string[];
  controls: string[];
  url: string;
  /** HSL triplet used to tint the game's card and start screen. */
  tint: string;
  /**
   * Height (px) the game needs to show everything without scrolling, at desktop and at
   * phone widths. The player scales the game down when the screen is shorter than this.
   * null means the game is left to scroll on its own at that size.
   */
  fit: { desktop: number | null; phone: number | null };
};

const arcade = "https://ansinaapk.github.io/useless-project-epic_games-";

export const sideQuests: SideQuest[] = [
  {
    id: "kaadle",
    zone: "puzzle",
    title: "KAAdle",
    tagline: "Get from one word to another by changing one letter at a time. Five new levels every day.",
    howTo: [
      "Change one letter at a time to turn the start word into the target word.",
      "Every step has to be a real word.",
      "Reach the target in as few steps as you can. There’s always a way through.",
    ],
    controls: ["Type", "Tap"],
    fit: { desktop: 680, phone: null },
    url: "https://kaadle.vercel.app/",
    tint: "190 80% 60%",
  },
  {
    id: "maze",
    zone: "arcade",
    title: "Maze of Random Victory",
    tagline: "Find the hidden exit before the clock runs out. A fresh maze every round, and mostly luck.",
    howTo: [
      "Move the dot around the maze. The exit is hidden somewhere.",
      "Stuck? Press Reveal for a two-second peek at the exit.",
      "The exit shows itself in the last five seconds. Reach it before the 30 seconds run out.",
    ],
    controls: ["Arrow keys", "Swipe"],
    fit: { desktop: 940, phone: 710 },
    url: `${arcade}/games/maze-game/`,
    tint: "330 85% 65%",
  },
  {
    id: "shooter",
    zone: "arcade",
    title: "0% Accuracy Shooter",
    tagline: "Stop the falling blocks crossing the red line. Your shots fly wherever they like.",
    howTo: [
      "Move left and right and shoot at the falling blocks.",
      "Every bullet flies off in a random direction. Fire a lot and hope.",
      "Don’t let blocks cross the red line. Each one costs a life. Survive 30 seconds for a bonus.",
    ],
    controls: ["← → + Space", "Touch pad"],
    fit: { desktop: 880, phone: 540 },
    url: `${arcade}/games/shooting/`,
    tint: "85 75% 55%",
  },
  {
    id: "clicker",
    zone: "arcade",
    title: "Pointless Clicker",
    tagline: "Click the green button as many times as you can in 30 seconds. It doesn’t make it easy.",
    howTo: [
      "Click the real button. It says CLICK, TAP, YES, OK, ME!, HERE or PRESS.",
      "Fakes look almost the same but have typos or question marks: CL1CK, TAP?, ME?, NO. Each fake costs 2 points.",
      "When the button turns red and says DON’T, don’t. That costs 3.",
      "Click again within about a second to build a combo, up to ×5 points a click.",
    ],
    controls: ["Click", "Tap"],
    fit: { desktop: 880, phone: 770 },
    url: `${arcade}/games/clicker/`,
    tint: "270 80% 70%",
  },
];
