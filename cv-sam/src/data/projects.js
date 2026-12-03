// All project content lives here.
// To add a project: copy one object, give it a unique `slug`, and add images to src/img/v3/.
// `images` is optional — without it the project shows a contour-map placeholder.

import spherexHero from '../img/v3/spherex-hero.jpg';
import spherexTargets from '../img/v3/spherex-targets.jpg';
import spherexFive from '../img/v3/spherex-five.jpg';
import newwhiteHero from '../img/v3/newwhite-hero.jpg';
import newwhiteCollection from '../img/v3/newwhite-collection.jpg';
import newwhiteClothes from '../img/v3/newwhite-clothes.jpg';
import kajHero from '../img/v3/kaj-hero.jpg';
import kajProjects from '../img/v3/kaj-projects.jpg';
import kajCase from '../img/v3/kaj-case.jpg';
import beeldGallery from '../img/v3/beeldhouwer-gallery.jpg';
import beeldDetail from '../img/v3/beeldhouwer-detail.jpg';
import beeldContact from '../img/v3/beeldhouwer-contact.jpg';
import orgelHero from '../img/v3/orgel-hero.jpg';
import orgelProgram from '../img/v3/orgel-program.jpg';
import orgelMobile from '../img/v3/orgel-mobile.jpg';
import lotusCast from '../img/v3/lotus-cast.jpg';
import lotusMenu from '../img/v3/lotus-menu.png';
import lotusTutorial from '../img/v3/lotus-tutorial.png';

const projects = [
  {
    slug: 'minion-yuri',
    name: 'Minion Yuri',
    year: '2026',
    type: 'NASA Space Apps hackathon',
    role: 'Front-end lead (React)',
    coord: 'RA 269.45 / DEC +4.77',
    tagline: 'Real NASA SPHEREx infrared photos, turned into a loop for any patch of sky, so anything that moves or changes stands out.',
    summary:
      'NASA’s SPHEREx telescope keeps photographing the whole sky in infrared. We turned those photos into a loop for any patch of sky, so anything that moves or changes stands out. I led the front-end in React.',
    tags: ['React', 'Python', 'FastAPI', 'NASA data'],
    live: 'https://stealingthemoon.earth',
    github: 'https://github.com/MinionYuriTeam/minion-yuri-SphereX',
    images: [
      { src: spherexHero, caption: 'A patch of sky as seen by SPHEREx in infrared (data: NASA/IPAC IRSA)' },
      { src: spherexFive, caption: 'The 5 test targets, each showing off a different feature' },
      { src: spherexTargets, caption: 'All 20 built-in targets in false colour' },
    ],
    story: [
      {
        title: 'Overview',
        body: 'NASA’s SPHEREx telescope keeps photographing the whole sky in infrared. We turned those photos into a loop for any patch of sky, so anything that moves or changes stands out. All with real SPHEREx data: you can watch Barnard’s Star creep across the frame, or find a brown dwarf that’s barely warmer than ice.',
      },
      {
        title: 'What I built',
        body: 'I led the front-end in React. What I built:',
        list: [
          'Search any star by name or position, or start from 20 built-in targets',
          'The blink player, with speed control and a field of view from 2′ to 40′',
          'GIF export and share links that open exactly the view you’re looking at',
          'A mobile layout, with a short explanation on every control',
        ],
      },
      {
        title: 'The team',
        body: 'None of this happens without the team: the data pipeline, the zoom loupe, the difference view, false colour and the spectrum were built by my teammates. Together we made it for NASA Space Apps 2026.',
      },
      {
        title: 'What I learned',
        body: 'I led the front-end while the whole team was building at the same time, in real time. I helped everyone with Git and merging, so we had almost no merge conflicts, and I helped teammates with their own parts. It tested my limits and showed me I can deliver under pressure.',
        list: [
          'Leading the front-end of a real team',
          'Working in real time with Git: branches, pull requests and merge conflicts',
          'Connecting a React front-end to a Python / FastAPI backend',
          'Designing for scientists and curious visitors at the same time',
          'Shipping a working product in one hackathon weekend',
        ],
      },
    ],
  },
  {
    slug: 'newwhite',
    name: 'NewWhite',
    year: '2024',
    type: 'Webshop',
    role: 'Design & development',
    coord: '52.51 N / 5.47 E',
    tagline: 'A clothing webshop for my own fashion concept, with the feeling of a city just after sunset.',
    summary:
      'A React clothing webshop for my own fashion concept. A city-at-dusk video sets the mood on the homepage, with a clothes catalogue, cart and scroll-reveal animations.',
    tags: ['React', 'CSS', 'JavaScript'],
    live: 'http://newwhite.nl/',
    github: 'https://github.com/Muubii/newwhite',
    images: [
      { src: newwhiteHero, caption: 'The homepage: a city-at-dusk video behind the brand name' },
      { src: newwhiteCollection, caption: 'The Clothes page: “Essentials, refined.” with category filters' },
      { src: newwhiteClothes, caption: 'The product grid: every item with its category, photo slider and price' },
    ],
    story: [
      { title: 'Overview', body: 'NewWhite is my own clothing brand concept, turned into a working webshop. I wanted it to feel like a real streetwear label: calm, a bit moody, and easy to shop on a phone.' },
      {
        title: 'What I built',
        body: 'A multi-page React app with its own navbar and footer, product data kept in one file, and pages that reveal themselves as you scroll.',
        list: ['Home with full-screen video hero', 'Clothes catalogue with sizes', 'Cart page', 'About & contact pages', 'Scroll-reveal animations (custom hook)', 'Responsive on mobile'],
      },
      { title: 'Challenge', body: 'Keeping a heavy background video fast and readable, and sharing product data cleanly between the catalogue and the cart.' },
      { title: 'What I learned', body: 'How to structure a bigger React project into pages, components and hooks, and how much small animations add to how a site feels.' },
    ],
  },
  {
    slug: 'portfolio-kaj',
    name: 'Portfolio Kaj',
    year: '2026',
    type: 'Portfolio website',
    role: 'Design & development',
    coord: '52.37 N / 4.90 E',
    tagline: 'A dark, bold portfolio for industrial product designer Kaj Niemeijer.',
    summary:
      'A portfolio I designed and built for my co-worker Kaj, an industrial product designer. It shows how he works, seven of his projects as full case studies, his skills and an FAQ.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    live: 'https://muubii.github.io/portifolio-kaj/',
    github: 'https://github.com/Muubii/portifolio-kaj',
    images: [
      { src: kajHero, caption: 'The homepage: big type and floating product photos' },
      { src: kajProjects, caption: 'The project overview' },
      { src: kajCase, caption: 'A case study opens with an image slider next to the story' },
    ],
    story: [
      {
        title: 'Overview',
        body: 'Kaj is an industrial product designer: from a hand-powered blender to an injection-mouldable Tamagotchi case. He needed a site that lets his products do the talking, so I built him a dark, bold portfolio in Dutch.',
      },
      {
        title: 'What I built',
        body: 'A one-page React + TypeScript site where all content comes from one typed data list.',
        list: [
          '“How I work” section with his 4-step process',
          '7 projects, each opening as a case study',
          'Case studies with an image slider, challenge, approach and result',
          'Skills and an FAQ that folds open',
          'Mobile menu and scroll-in animations',
          'Deployed on GitHub Pages',
        ],
      },
      { title: 'What I learned', body: 'Building for someone else: listening to what they need, and using TypeScript and Tailwind to keep a content-heavy site clean and consistent.' },
    ],
  },
  {
    slug: 'beeldhouwer-werkeiland',
    name: 'Beeldhouwer Werkeiland',
    year: '2025',
    type: 'Client website',
    role: 'Web development',
    coord: '52.53 N / 5.43 E',
    tagline: 'A website for sculptor Aad van Dam, who works in stone on the Werkeiland in Lelystad.',
    summary:
      'A website for sculptor Aad van Dam on the Werkeiland in Lelystad. Visitors browse his recent work, and he can add new sculptures himself through his own login.',
    tags: ['React', 'Firebase', 'Client'],
    live: 'https://beeldhouwerwerkeilandlelystad.nl/',
    github: null,
    images: [
      { src: beeldGallery, caption: 'Recent work: every sculpture with its stone and whether it’s for sale' },
      { src: beeldDetail, caption: 'Each sculpture has its own page with photos and details' },
      { src: beeldContact, caption: 'Contact page with a form and a map of the Werkeiland' },
    ],
    story: [
      {
        title: 'Overview',
        body: 'Aad van Dam is a self-taught sculptor who works in serpentine, alabaster, marble and other stone. He wanted a place to show his work, and to keep it up to date without needing a developer every time.',
      },
      {
        title: 'What I built',
        body: 'A React site with Firebase behind it, so the content lives online and Aad manages it himself.',
        list: [
          'Gallery of recent work with “for sale” / “sold” labels',
          'A page per sculpture with its own photos',
          'Login so Aad can upload and edit his own work',
          'Photos stored in Firebase Storage',
          'Contact form and Google Maps location',
          'Links to his Instagram and Facebook',
        ],
      },
      { title: 'What I learned', body: 'Working with a real client, and building something a non-technical person can keep up to date on their own.' },
    ],
  },
  {
    slug: 'orgelconcerten-flevoland',
    name: 'Orgelconcerten Flevoland',
    year: '2026',
    type: 'Client website',
    role: 'Web development',
    coord: '52.52 N / 5.72 E',
    tagline: 'An event site for a piano concert by Gijs Boelen in the Petruskerk, Lelystad.',
    summary:
      'An event website for a concert by pianist and composer Gijs Boelen in the Petruskerk in Lelystad: the time schedule, location, tickets, the musician and the full programme on one page.',
    tags: ['React', 'Responsive', 'Client'],
    live: 'https://orgelconcertenflevoland.nl/',
    github: null,
    images: [
      { src: orgelHero, caption: 'The concert at a glance, with a button to order tickets' },
      { src: orgelProgram, caption: 'The full concert programme' },
      { src: orgelMobile, caption: 'The same page on a phone', tall: true },
    ],
    story: [
      {
        title: 'Overview',
        body: 'A one-page site for a piano concert in the Petruskerk in Lelystad (11 April 2026). Everything a visitor needs (when, where, how much and what is played) in one clear place.',
      },
      {
        title: 'What I built',
        body: 'A dark, calm one-page React site with a menu that jumps to each section.',
        list: [
          'Concert info with time schedule and address',
          'Ticket section (€10, children under 12 free)',
          'About the pianist, with a link to his own site',
          'Full programme: Fodor, De Lange jr. and his own compositions',
          'Works on phone and desktop',
        ],
      },
      { title: 'What I learned', body: 'Making information-heavy content (dates, prices, a whole programme) easy to scan, and building for a real event with a real deadline.' },
    ],
  },
  {
    slug: 'lotus-blade',
    name: 'Lotus Blade',
    year: '2026',
    type: 'Game (in progress)',
    role: 'Solo developer',
    coord: 'LEVEL 01 / START',
    tagline: 'A 2D pixel story game about two blades of the Lotus Sect, torn apart and searching for each other.',
    summary:
      'A 2D pixel story game I’m making in Godot. Kai and Yuna were the unbeatable pair of the Lotus Sect, until the Night of Ash tore them apart. You play as Kai, searching for her.',
    tags: ['Godot', 'GDScript', 'Pixel art'],
    live: null,
    github: 'https://github.com/Muubii/Lotus-Blade',
    pixelated: true,
    images: [
      { src: lotusMenu, caption: 'The main menu: sakura ruins with falling petals' },
      { src: lotusTutorial, caption: 'The tutorial: talking to the Old Sage, with an Omori-inspired dialogue box' },
      { src: lotusCast, caption: 'The cast so far: Kai, Yuna, Elder Moku and a stone guardian', tall: true },
    ],
    story: [
      {
        title: 'The concept',
        body: 'High in the mountains, hidden among cherry trees, stood the Lotus Sect. Kai and Yuna were its two unbeatable blades, until the Night of Ash: the sect’s stone guardians turned against it and the two were separated. The game follows Kai as he sets out to find Yuna again.',
      },
      {
        title: 'Where it’s at',
        body: 'The game is still in progress. Right now I’m building the prologue: a tutorial in the ruins of the old sanctuary.',
        list: [
          'Main menu with New game, Settings and Credits',
          'Prologue with story cards and dialogue',
          'Moving and sword combat as Kai',
          'Stone guardian enemies to defeat',
          'Its own soundtrack and pixel font',
        ],
      },
      { title: 'What I’m learning', body: 'Thinking in scenes, nodes and game loops, a very different way of building than websites, and keeping a long personal project going.' },
    ],
  },
];

export default projects;
