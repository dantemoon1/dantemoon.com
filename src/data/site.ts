export const site = {
  domain: 'dantemoon.com',
  name: 'Dante Moon',
  now: 'Data scientist at Optum. MCS student at UIUC. Living in Chicago.',
  description: 'Dante Moon: data scientist, builder, Chicago.',
  // shown under the display when "Now" is hovered
  bio: 'Data scientist at Optum, building models that read clinical notes. Master of Computer Science student at UIUC. Building products on the side, in Chicago.',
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
    blurb: 'Feedback from every home showing, automatically.',
    detail: "Aftershow follows up with buyer's agents after every home showing, collects their feedback, and hands listing agents an update for their seller.",
    image: '/shots/aftershow.jpg',
    crop: [0.07, 0.13, 0.42, 0.24],
  },
  {
    name: 'blockyourapps',
    url: 'https://blockyourapps.com',
    host: 'blockyourapps.com',
    blurb: 'Your AI agent blocks the apps that eat your day.',
    detail: 'An app blocker for Instagram, TikTok and YouTube that your AI agent can switch on for you, before the afternoon disappears.',
    image: '/shots/blockyourapps.jpg',
    crop: [0.08, 0.33, 0.84, 0.28],
  },
  {
    name: 'Hermes Bot',
    url: 'https://github.com/dantemoon1/hermes-bot',
    host: 'github.com/dantemoon1',
    blurb: 'A Mac home for the AI bots you run yourself.',
    detail: 'A native Mac app for Hermes bots. Replies stream in with lists, code and little charts the bots draw, and a bot asks in the chat before it runs anything.',
    image: '/shots/hermes-bot.png',
    crop: [0, 0, 1, 1],
  },
  {
    name: 'Lofi New Tab',
    url: 'https://github.com/dantemoon1/lofi-newtab',
    host: 'github.com/dantemoon1',
    blurb: 'A calm new tab: lofi video, clock, pomodoro.',
    detail: 'A Chrome new tab page with a lofi YouTube background, a clean clock, weather and a pomodoro timer that stays in sync across tabs.',
    image: '/shots/lofi.jpg',
    crop: [0, 0, 1, 1],
  },
];

export const contact = [
  { label: 'email', value: 'dante@hey.com', url: 'mailto:dante@hey.com' },
  { label: 'github', value: 'dantemoon1', url: 'https://github.com/dantemoon1' },
  { label: 'linkedin', value: 'dantemoon', url: 'https://linkedin.com/in/dantemoon' },
];
