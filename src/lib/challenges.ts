export const challengeCategories = [
  "Coding",
  "Technology",
  "Fitness",
  "Creativity",
  "Productivity",
  "General",
  "Fun",
  "Brain Teasers",
  "Social",
  "Learning",
] as const;

export type ChallengeCategory = (typeof challengeCategories)[number];
export type CategoryFilter = ChallengeCategory | "All";

export interface Challenge {
  id: string;
  category: ChallengeCategory;
  text: string;
}

const challengeTexts = {
  Coding: [
    "Build a tiny tool that solves one annoyance you have today.",
    "Refactor one function until its purpose fits in a single sentence.",
    "Recreate a familiar interface using only HTML and CSS.",
    "Write a script that safely renames a batch of files.",
    "Add a keyboard shortcut to a side project.",
    "Turn one repetitive task into a command-line helper.",
    "Learn one API method and make a five-line demo.",
    "Find a bug by writing the smallest test that exposes it.",
    "Create a one-page website for an imaginary café.",
    "Explain a coding concept with a tiny example and no jargon.",
  ],
  Technology: [
    "Discover one browser feature you have never tried and test it.",
    "Make your home screen calmer by removing one distracting app.",
    "Explore the settings of a device you use every day.",
    "Find an open-source tool that makes a small task easier.",
    "Teach someone one handy shortcut on their phone or computer.",
    "Try a new keyboard shortcut and use it five times today.",
    "Organize one digital folder so its contents make instant sense.",
    "Pick a technology headline and trace it back to its source.",
    "Set up a simple automation for a task you repeat each week.",
    "Find one privacy setting you have never reviewed before.",
  ],
  Fitness: [
    "Take a 15-minute walk and notice three things you usually miss.",
    "Stretch gently for five minutes between two everyday tasks.",
    "Try a movement you have not done in a while, at your own pace.",
    "Take the scenic route on your next walk.",
    "Put on one song and move in whatever way feels good.",
    "Do a posture reset: stand, roll your shoulders, and breathe slowly.",
    "Explore a nearby path or park you have never visited.",
    "Balance on one foot while waiting for the kettle or coffee.",
    "Try a short beginner mobility routine from a trusted source.",
    "Take a screen break and walk around your space for a few minutes.",
  ],
  Creativity: [
    "Draw the nearest object without lifting your pen from the page.",
    "Write a six-line story that begins with a knock at the door.",
    "Take a photo of something ordinary from an unexpected angle.",
    "Invent a new color and describe what it feels like.",
    "Make a tiny collage from paper scraps or saved images.",
    "Design a book cover for a book that does not exist.",
    "Write a haiku about the weather outside your window.",
    "Turn a random household object into a character with a backstory.",
    "Create a playlist cover using only shapes and three colors.",
    "Describe your day as if it were the opening scene of a film.",
  ],
  Productivity: [
    "Close five tabs you no longer need and keep only what matters.",
    "Write down the one task that would make today feel complete.",
    "Clear one small surface and leave only what you use daily.",
    "Set a 10-minute timer and make a start on a task you keep postponing.",
    "Turn a vague task into three small, specific next steps.",
    "Unsubscribe from one email that no longer earns your attention.",
    "Prepare one thing tonight that will make tomorrow easier.",
    "Move one important task onto your calendar with a realistic time.",
    "Take a two-minute pause before switching to your next task.",
    "Pick one notification to silence for the rest of the afternoon.",
  ],
  General: [
    "Take a different route to a place you visit all the time.",
    "Rearrange one small thing in your room and see how it feels.",
    "Make a cup of your favorite drink and enjoy it without multitasking.",
    "Write down three small things that went better than expected.",
    "Spend a few minutes looking at the sky, wherever you are.",
    "Choose a song you love and listen all the way through.",
    "Find one object you no longer need and pass it along.",
    "Try a new fruit, snack, or flavor the next time you shop.",
    "Notice a detail in a familiar place that you had never seen before.",
    "Give yourself permission to do one thing a little differently today.",
  ],
  Fun: [
    "Invent a silly award for something someone did well today.",
    "Give a dramatic movie-trailer voice-over to your next ordinary task.",
    "Create a two-person handshake with someone who is up for it.",
    "Make up a name for the nearest cloud or houseplant.",
    "Try to make someone laugh using only a terrible pun.",
    "Narrate your next snack like a very serious food critic.",
    "Build the tallest paper tower you can in three minutes.",
    "Pick a song and give one household object its own dance move.",
    "Invent a holiday and decide how people would celebrate it.",
    "Draw a tiny mustache on a sticky note and hide it for someone to find.",
  ],
  "Brain Teasers": [
    "Without looking it up, name five countries whose names end in A.",
    "How many squares can you count on a standard chessboard? Find them all.",
    "Think of a word that becomes shorter when you add two letters.",
    "Name three things that get wetter the more they dry.",
    "Can you list the months that have 28 days without missing any?",
    "Find a number that is the same when added to itself or multiplied by itself.",
    "Name four words that rhyme with orange, real or made up.",
    "Count how many times the letter E appears in a sentence you choose.",
    "Find a word that has three consecutive double letters.",
    "Without writing it down, multiply 17 by 6 in your head.",
  ],
  Social: [
    "Send someone a message telling them one thing you appreciate about them.",
    "Ask a friend what small thing they are looking forward to this week.",
    "Give a sincere compliment to someone who might not expect one.",
    "Call or voice-note someone you have been meaning to catch up with.",
    "Ask someone to recommend a song, then give it a proper listen.",
    "Share a funny memory with someone who was there with you.",
    "Invite someone for a short walk or a relaxed catch-up.",
    "Learn the name of someone you see regularly but have not met yet.",
    "Ask a person you care about what has been making them smile lately.",
    "Leave a kind note for someone to find when they need it.",
  ],
  Learning: [
    "Learn three useful words in a language you do not speak.",
    "Watch a short explainer about a topic you know almost nothing about.",
    "Read one article from a field far outside your usual interests.",
    "Learn why your favorite everyday object was invented.",
    "Find a constellation visible this season and locate it tonight.",
    "Ask someone to teach you a skill they enjoy using.",
    "Listen to a short podcast episode on a completely new subject.",
    "Learn one fact about the history of the place where you live.",
    "Pick a word you use often and discover its origin.",
    "Explain something you recently learned as if telling a curious friend.",
  ],
} satisfies Record<ChallengeCategory, readonly string[]>;

export const challenges: readonly Challenge[] = challengeCategories.flatMap((category) =>
  challengeTexts[category].map((text, index) => ({
    id: `${category.toLowerCase().replaceAll(" ", "-")}-${index + 1}`,
    category,
    text,
  })),
);

export function getRandomChallenge(
  category: CategoryFilter,
  previousId?: string,
  random: () => number = Math.random,
): Challenge {
  const pool = category === "All" ? challenges : challenges.filter((item) => item.category === category);
  const fallback = pool[0] ?? challenges[0];

  if (!fallback) {
    throw new Error("Challenge catalog is empty.");
  }

  const options = pool.length > 1 && pool.some((item) => item.id !== previousId)
    ? pool.filter((item) => item.id !== previousId)
    : pool;
  const index = Math.max(0, Math.min(Math.floor(random() * options.length), options.length - 1));

  return options[index] ?? fallback;
}