export interface QuestTemplate {
  title: string;
  description: string;
  interest: string;
  rewardCoins: number;
  steps: {
    title: string;
    description: string;
    dayNumber: number;
  }[];
}

export const QUEST_TEMPLATES: QuestTemplate[] = [
  {
    interest: 'Coding',
    title: 'Build a Mini Project',
    description: 'Create a small functional application from scratch this week.',
    rewardCoins: 50,
    steps: [
      { dayNumber: 1, title: 'Plan & Setup', description: 'Define features and initialize the repository.' },
      { dayNumber: 2, title: 'UI Layout', description: 'Build the basic structure and navigation.' },
      { dayNumber: 3, title: 'Core Logic', description: 'Implement the primary functionality.' },
      { dayNumber: 4, title: 'State Management', description: 'Handle data flow and user interactions.' },
      { dayNumber: 5, title: 'Styling', description: 'Add CSS and polish the visual design.' },
      { dayNumber: 6, title: 'Bug Fixing', description: 'Test and fix any issues.' },
      { dayNumber: 7, title: 'Deployment', description: 'Push to GitHub or deploy to a hosting service.' }
    ]
  },
  {
    interest: 'Fitness',
    title: 'Active Week Challenge',
    description: 'Boost your physical activity with daily focused movements.',
    rewardCoins: 40,
    steps: [
      { dayNumber: 1, title: 'Walk 5k', description: 'Complete a 5km walk at a steady pace.' },
      { dayNumber: 2, title: 'Bodyweight Session', description: 'Do 3 sets of pushups, squats, and planks.' },
      { dayNumber: 3, title: 'Active Recovery', description: '30 minutes of light stretching or yoga.' },
      { dayNumber: 4, title: 'HIIT Workout', description: '20 minutes of high-intensity interval training.' },
      { dayNumber: 5, title: 'Walk 5k', description: 'Complete another 5km walk.' },
      { dayNumber: 6, title: 'Full Body Workout', description: 'Intense session focusing on all major muscle groups.' },
      { dayNumber: 7, title: 'Rest & Reflect', description: 'Short walk and log how you feel.' }
    ]
  },
  {
    interest: 'Cooking',
    title: 'Master a New Cuisine',
    description: 'Explore the flavors of a cuisine you have never tried before.',
    rewardCoins: 45,
    steps: [
      { dayNumber: 1, title: 'Research Recipes', description: 'Pick 3 recipes from your chosen cuisine.' },
      { dayNumber: 2, title: 'Grocery Shopping', description: 'Buy all the unique ingredients needed.' },
      { dayNumber: 3, title: 'Kitchen Prep', description: 'Practice a specific cutting or cooking technique.' },
      { dayNumber: 4, title: 'Cook Appetizer', description: 'Prepare a traditional starter.' },
      { dayNumber: 5, title: 'Cook Main Dish', description: 'Prepare the signature main course.' },
      { dayNumber: 6, title: 'Cook Dessert', description: 'Prepare a sweet treat from the cuisine.' },
      { dayNumber: 7, title: 'Feast & Share', description: 'Enjoy the meal and share a photo.' }
    ]
  },
  {
    interest: 'Sustainability',
    title: 'Zero Waste Week',
    description: 'Minimize your environmental footprint by reducing waste.',
    rewardCoins: 60,
    steps: [
      { dayNumber: 1, title: 'Waste Audit', description: 'Observe what you throw away today.' },
      { dayNumber: 2, title: 'Plastic-Free Shopping', description: 'Use reusable bags and avoid plastic packaging.' },
      { dayNumber: 3, title: 'Composting Start', description: 'Begin separating organic waste.' },
      { dayNumber: 4, title: 'Energy Savings', description: 'Unplug unused electronics and use natural light.' },
      { dayNumber: 5, title: 'Repurpose Day', description: 'Fix something broken or upcycle an old item.' },
      { dayNumber: 6, title: 'Meatless Day', description: 'Eat plant-based meals to reduce carbon footprint.' },
      { dayNumber: 7, title: 'Reflection', description: 'Commit to one permanent sustainable habit.' }
    ]
  },
  {
    interest: 'Photography',
    title: 'Composition Master',
    description: 'Improve your photography skills by focusing on different composition techniques.',
    rewardCoins: 40,
    steps: [
      { dayNumber: 1, title: 'Rule of Thirds', description: 'Take 5 photos using the rule of thirds grid.' },
      { dayNumber: 2, title: 'Leading Lines', description: 'Find and photograph natural leading lines.' },
      { dayNumber: 3, title: 'Negative Space', description: 'Experiment with minimalist compositions.' },
      { dayNumber: 4, title: 'Golden Hour', description: 'Shoot during the first or last hour of sunlight.' },
      { dayNumber: 5, title: 'Macro World', description: 'Take close-up shots of everyday objects.' },
      { dayNumber: 6, title: 'Night Photography', description: 'Capture long exposures or low-light scenes.' },
      { dayNumber: 7, title: 'Edit & Curate', description: 'Pick your best 3 shots and edit them.' }
    ]
  },
  {
    interest: 'Reading',
    title: 'Deep Dive Reading',
    description: 'Finish a book and explore its themes in depth.',
    rewardCoins: 35,
    steps: [
      { dayNumber: 1, title: 'Pick a Book', description: 'Choose a book you have been wanting to read.' },
      { dayNumber: 2, title: 'First 50 Pages', description: 'Set aside uninterrupted time to start.' },
      { dayNumber: 3, title: 'Middle Chapter', description: 'Read at least 25% of the book today.' },
      { dayNumber: 4, title: 'Note-Taking', description: 'Write down 3 quotes that resonate with you.' },
      { dayNumber: 5, title: 'Reading Sprint', description: 'Push past the halfway mark of the book.' },
      { dayNumber: 6, title: 'Final Chapters', description: 'Finish the book and reflect on the ending.' },
      { dayNumber: 7, title: 'Review & Share', description: 'Write a short review or share it with a friend.' }
    ]
  },
  {
    interest: 'Gaming',
    title: 'Game Development Journey',
    description: 'Learn the fundamentals of game design and mechanics.',
    rewardCoins: 50,
    steps: [
      { dayNumber: 1, title: 'Concept Design', description: 'Outline a simple game mechanic and theme.' },
      { dayNumber: 2, title: 'Engine Setup', description: 'Install Unity, Godot, or a simple JS framework.' },
      { dayNumber: 3, title: 'Player Movement', description: 'Get a character moving on the screen.' },
      { dayNumber: 4, title: 'Basic Combat/Interaction', description: 'Add a way for players to interact.' },
      { dayNumber: 5, title: 'Level Design', description: 'Build one small, playable level.' },
      { dayNumber: 6, title: 'Sound & Polish', description: 'Add basic sound effects and visual feedback.' },
      { dayNumber: 7, title: 'Playtest', description: 'Have someone play your game and give feedback.' }
    ]
  },
  {
    interest: 'Art',
    title: 'Sketchbook Habit',
    description: 'Develop a daily drawing habit to unlock your creativity.',
    rewardCoins: 40,
    steps: [
      { dayNumber: 1, title: 'Blind Contour', description: 'Draw an object without looking at the paper for 5 minutes.' },
      { dayNumber: 2, title: 'Value Study', description: 'Create a 5-step value scale and apply it to a simple sphere.' },
      { dayNumber: 3, title: 'Nature Sketch', description: 'Go outside and draw a tree or a flower from observation.' },
      { dayNumber: 4, title: 'Perspective Basics', description: 'Draw a room using one-point perspective.' },
      { dayNumber: 5, title: 'Self Portrait', description: 'Look in a mirror and sketch your own features.' },
      { dayNumber: 6, title: 'Color Theory', description: 'Experiment with a limited palette (e.g., only primary colors).' },
      { dayNumber: 7, title: 'Full Composition', description: 'Combine what you learned into a finished drawing.' }
    ]
  },
  {
    interest: 'Music',
    title: 'Songwriting Spark',
    description: 'Go from a simple idea to a rough demo of an original song.',
    rewardCoins: 55,
    steps: [
      { dayNumber: 1, title: 'Chord Progression', description: 'Pick 3-4 chords that sound good together.' },
      { dayNumber: 2, title: 'Melody Hunt', description: 'Hum or play different melodies over your chords.' },
      { dayNumber: 3, title: 'Lyrical Theme', description: 'Choose a topic and write down a list of related words.' },
      { dayNumber: 4, title: 'Verse Construction', description: 'Write the lyrics and melody for the first verse.' },
      { dayNumber: 5, title: 'Chorus Hook', description: 'Create a catchy and memorable chorus.' },
      { dayNumber: 6, title: 'Bridge/Structure', description: 'Connect your sections with a bridge or simple transition.' },
      { dayNumber: 7, title: 'Record a Demo', description: 'Capture a rough recording of your song on your phone.' }
    ]
  },
  {
    interest: 'DIY',
    title: 'Home Improvement Project',
    description: 'Tackle a small DIY project to enhance your living space.',
    rewardCoins: 45,
    steps: [
      { dayNumber: 1, title: 'Project Selection', description: 'Identify something small that needs fixing or building.' },
      { dayNumber: 2, title: 'Supply Run', description: 'Make a list and buy all necessary materials.' },
      { dayNumber: 3, title: 'Area Prep', description: 'Clear your workspace and organize your tools.' },
      { dayNumber: 4, title: 'Main Construction', description: 'Perform the core building or fixing task.' },
      { dayNumber: 5, title: 'Detail Work', description: 'Sand, paint, or add finishing touches.' },
      { dayNumber: 6, title: 'Assembly/Install', description: 'Put everything together and put it in its place.' },
      { dayNumber: 7, title: 'Admire & Clean', description: 'Clean up your workspace and enjoy your handiwork.' }
    ]
  }
];

export function getWeekNumber(date: Date) {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}
