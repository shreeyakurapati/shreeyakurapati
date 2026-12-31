window.WORLD_CONTENT=(()=>{
/* ===== Everything the bamboo garden homepage says. Edit the words here, save, and refresh. =====
   Links starting with #/ go to the pages of the existing site. */
const NAME = 'Shreeya Kurapati';
const HINT = 'Explore my little world';

/* the tabs at the top, and the end of the walk: name, link, one line */
const TABS = [['Work', '#/work', 'Research, groups, and things I’ve built'], ['Writing', '#/writing', 'Books, poetry, journals, and notes'], ['About', '#/about', 'Who I am, my resume, and why pandas']];
const END = ['That’s the garden', 'Everything here has a longer version. Pick a page to read more.'];

const PLACES = {
  house: { nav: 'Main house', title: 'Hi, I’m Shreeya', sec: 'About me', tab: 'About',
    text: ['I’m a high school sophomore at Khan Lab School in Mountain View. I’m interested in neuroscience, AI, and biology, and I spend most of my time on research, student groups, and writing. I’m also a youth lead at VT Seva, a global nonprofit.',
      'Why pandas? I see a lot of myself in them. We both like noodles and kung fu, and we’re both pretty calm and like our routines. They’re also playful, curious, and smart, and I try to be too.'],
    links: [['More about me', '#/about'], ['Resume', '#/resume']] },
  bamboo: { nav: 'Bamboo forest', title: 'Things I’m into', sec: 'Interests',
    text: ['Each paper strip tied to the bamboo is one of my interests. Touch one to read it. A few stalks without strips are hiding something.'], links: [['How they all connect', '#/map']] },
  reading: { nav: 'Reading corner', title: 'Books and learning', sec: 'Books and learning', tab: 'Books', text: ['Some things I’ve written, edited, or helped publish.'],
    list: [['The Ruler’s Game', 'My dystopian story about a world ruled by AI', '#/p/rulers'], ['The Last Guest', 'A Homeric poem in iambic pentameter, written with Shanti', '#/p/lastguest'], ['The CETO Conspiracy', 'An anthology my class wrote and published', '#/p/ceto'], ['KLS literary journal', 'Co-founder, and Managing Editor of the Khranicle', '#/p/journal']], links: [['All my writing', '#/writing']] },
  garden: { nav: 'Garden', title: 'What I’m growing', sec: 'Projects', text: [],
    list: [['Plasma and red blood cells', 'First-author research on how plasma changes cell shape', '#/p/rbc'], ['Swarm robotics', 'A mobile app that coordinates six small robots', '#/p/swarm'], ['iGEM synthetic biology', 'Gold medals in 2025 and 2026, team lead for 2027', '#/p/igem'], ['AI4Makers', 'An AI club where students build their own apps', '#/p/ai4m'], ['ForREST', 'Workshops on stress, memory, and studying', '#/p/forrest'], ['Synapse Sisters', 'The neuroscience club for girls that I founded', '#/p/synapse'], ['VT Seva', 'Youth lead and Environmental Service Lead at a global nonprofit', '#/p/vtseva']], links: [['All my work', '#/work']] },
  pond: { nav: 'Pond', title: 'Memories', sec: 'Memories', text: ['Touch the water. Every ripple brings one up.'], memories: true, links: [] },
  clearing: { nav: 'Hidden clearing', title: 'You found the clearing', sec: 'Gallery', text: ['A gallery of websites I’ve made, for the groups I run, for school, and for myself.'],
    list: [['ForREST', 'growwforrest.org', 'https://www.growwforrest.org'], ['Synapse Sisters', 'synapse-sisters.vercel.app', 'https://synapse-sisters.vercel.app'], ['KLS STEAM', 'Our student literary journal, set in a night sky', 'https://kls-steam.vercel.app'], ['The Water Clock Project', 'Five containers draining in 3D, with the calculus', 'https://water-clock-calc-summative.vercel.app'], ['iGEM team wiki', 'The Cluck is Ticking, 2026', 'https://2026.igem.wiki/khanlab-bayarea/']], links: [['More about these', '#/p/websites']] }
};

const INTERESTS = [
  ['Neuroscience', 'I founded Synapse Sisters, where we pick a topic like memory or illusions each week and talk it through.', '#/p/synapse'],
  ['Artificial intelligence', 'I’m curious whether face recognition repeats the biases human brains have.', '#/p/sra'],
  ['Kung fu', 'Second-degree black belt, working toward my third.', '#/about'],
  ['Synthetic biology', 'My iGEM team made a biosensor that turns blue when meat spoils.', '#/p/igem'],
  ['Robot swarms', 'Simple robots, no leader, and somehow the group still moves together.', '#/p/swarm'],
  ['How people learn', 'I’m interning with RubberDuck AI, looking at how fast children learn when they’re taught.', '#/p/rubberduck'],
  ['Stories and poetry', 'I’ve published a dystopian story, and co-wrote a sequel of sorts to the Odyssey in iambic pentameter.', '#/s/writing'],
  ['The retina', 'I’m studying what a neural network learns when it compresses images, and how that compares with an eye.', '#/p/retina']
];
const SECRETS = [
  'Inside this one: my robots start moving about 0.2 seconds after I press the button.',
  'Inside this one: 30 of about 600 applicants got into my summer research program. I was one of them.',
  'Inside this one: a question I’m still working on. How can swarm behavior be designed without trial and error?'
];
const STONES = [
  'Under this stone: 98.43 volunteer hours with Girl Scouts.',
  'Under this stone: I visited five senior homes to teach people how to spot online scams.',
  'Under this stone: more than 100 hours of service with VT Seva, and a Gold award for them.'
];
const MEMORIES = [
  ['March 2023', 'My first IEEE poster, about robots that move as a swarm.'],
  ['2025', 'A gold medal at iGEM with Rock the Plastics.'],
  ['2025', 'Standing in front of a room of seniors with 30 slides about scams.'],
  ['September 2026', 'Our first guest speaker at Synapse Sisters, from the UK.'],
  ['October 2026', 'Our red blood cell paper, finished and accepted for a conference in Malaysia.'],
  ['2026', 'Another iGEM gold, this time with The Cluck is Ticking.']
];
const PANDAS = {
  sleep: ['Asleep after noodles', 'We’re both calm, and we both like a routine. The noodles come first, then the nap.'],
  eat: ['Eating bamboo', 'This one eats bamboo. I’d pick noodles, and I think he would too if he tried them.'],
  walk: ['Out for a walk', 'Playful and curious. There’s always one more thing to go look at.'],
  hide: ['Someone is hiding here', 'You found the shy one. Smart pandas pick good hiding spots.'],
  kungfu: ['Practicing kung fu', 'We both do kung fu. I’m a second-degree black belt, so his belt has two stripes too.']
};
return {NAME, HINT, PLACES, INTERESTS, SECRETS, STONES, MEMORIES, PANDAS, TABS, END};
})();
