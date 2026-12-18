export const site = {
  domain: 'dantemoon.com',
  name: 'Dante Moon',
  now: 'I’m a data scientist at Optum and a master’s student in computer science at UIUC. On the side, I love building fun things for the internet.',
  bio: 'I build end-to-end machine learning pipelines to automate medical coding for insurance claims. I combine multiple models to interpret clinical notes and predict billing codes.',
  description: 'I’m Dante Moon, a data scientist in Chicago. Here are a few things I’ve made in my spare time.',
};

// Hovering "Now" lays these out together on the display, like things pinned to a board.
// x, y (center) and w are fractions of the display; rotate is in degrees.
export const nowCollage = {
  items: [
    { image: '/now/chicago-line.jpg', x: 0.37, y: 0.52, w: 0.66, rotate: -2 },
    { image: '/now/optum.png', x: 0.8, y: 0.26, w: 0.3, rotate: 4 },
    { image: '/now/illinois.png', x: 0.8, y: 0.7, w: 0.12, rotate: -6 },
  ],
};

export const projects = [
  {
    name: 'Aftershow',
    url: 'https://tryaftershow.com',
    host: 'tryaftershow.com',
    blurb: 'Collects feedback from agents after home showings.',
    detail: 'After a showing, Aftershow asks the buyer’s agent how it went. The listing agent gets a summary to share with the seller.',
    image: '/shots/aftershow.jpg',
    scale: 0.5, // Keep the dashboard labels legible on small screens.
    crop: [0.08, 0.39, 0.53, 0.42],
  },
  {
    name: 'blockyourapps',
    url: 'https://blockyourapps.com',
    host: 'blockyourapps.com',
    blurb: 'Lets your AI agent block distracting apps.',
    detail: 'You can ask your agent to block Instagram, TikTok or YouTube without leaving the conversation.',
    image: '/shots/blockyourapps.jpg',
    crop: [0.08, 0.33, 0.84, 0.28],
  },
  {
    name: 'Hermie',
    url: 'https://hermiebot.com',
    host: 'hermiebot.com',
    blurb: 'A nicer home for your Hermes bots on iPhone, iPad and Mac.',
    detail: 'Connects to your own Hermes server with group chats, voice and synced Spaces. Your bots keep working in the background and check in when they need you.',
    image: '/shots/hermie.png',
    scale: 0.75, // Keep the chat preview legible on small screens.
    crop: [0, 0, 1, 1],
  },
  {
    name: 'Lofi New Tab',
    url: 'https://github.com/dantemoon1/lofi-newtab',
    host: 'github.com/dantemoon1',
    blurb: 'Lofi music and a Pomodoro timer in each new tab.',
    detail: 'I made the timer sync across tabs. Start a focus session in one tab and you’ll see the same countdown in every new one.',
    image: '/shots/lofi.jpg',
    crop: [0, 0, 1, 1],
  },
];

export const contact = [
  { label: 'email', value: 'dante@hey.com', url: 'mailto:dante@hey.com' },
  { label: 'github', value: 'dantemoon1', url: 'https://github.com/dantemoon1' },
  { label: 'linkedin', value: 'dantemoon', url: 'https://linkedin.com/in/dantemoon' },
];
