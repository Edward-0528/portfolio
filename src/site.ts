// Facts used across pages. Numbers come from the project repos (git history,
// test runs, docs) as of October 2026 and the store listings as of December 2026;
// update them here, not inline.

export const PERSON = {
  name: 'Edward Granados',
  role: 'Software Engineer',
  location: 'Irvine, CA',
  email: 'alexanders.edward@gmail.com',
  github: 'https://github.com/Edward-0528',
  linkedin: 'https://www.linkedin.com/in/edward-granados/',
  resume: '/Edward-Granados-Resume.pdf',
}

export const CORE_PLUS = {
  appStore: 'https://apps.apple.com/app/id6752533436',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.anonymous.coreplus',
  web: 'https://coreplusct.com',
  commits: '730+',
  tests: '525',
  releases: '80+',
  /** App Store average and rating count. */
  rating: '5.0',
  ratings: '15',
}

export const COSMIC = {
  commits: '79',
  tests: '1,250+',
  levels: '500',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.cosmiccuties.cosmic_cuties',
  appStore: 'https://apps.apple.com/us/app/cosmic-cuties-match-3-puzzle/id6818844800',
  /** Store version shown on the case study; both stores carry the same build. */
  version: '1.1',
}

export const VAULT = {
  appStore: 'https://apps.apple.com/us/app/vault-tcg-scanner/id6834598080',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.edward.vault',
  /** Google Play launch day. Before it, the site shows "coming" instead of a Play link that 404s. */
  googlePlayLaunch: '2026-12-25T00:00:00-08:00',
  web: 'https://getvaulttcg.netlify.app',
  /** From the repo as of December 2026: first commit Nov 13, App Store review Nov 25. */
  commits: '220+',
  daysToStore: '12',
  /** Node test runner cases across the Edge Functions. */
  tests: '270+',
  games: '20+',
}

/** True once Vault's Google Play listing is live, so the Play button turns on by itself. */
export const vaultOnPlay = () => Date.now() >= Date.parse(VAULT.googlePlayLaunch)

export const CROSS_MY_WORDS = {
  appStore: 'https://apps.apple.com/us/app/cross-my-words/id6766165878',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.crossywords.app',
}

export const ONCE_A_LIAR = {
  demo: 'https://oncealiar.onrender.com/',
}

export const POP_POP = {
  live: 'https://ladle.netlify.app',
}

/** Automated tests across Core+ (525), Cosmic Cuties (1,250+) and Vault TCG (271). */
export const TOTAL_TESTS = '2,000+'

/** App Store reviews of Core+, summarized (titles are the reviewers' own). */
export const REVIEWS = [
  {
    title: 'Really cool smooth interface',
    gist: 'Easy, organised, and tracks calories and workouts in one place. Even casts workouts to the TV.',
    who: 'Eddieag79',
  },
  {
    title: 'Awesome App',
    gist: 'A beginner says the workout guides and calorie counter kept them on track.',
    who: 'Mary 00527',
  },
  {
    title: 'Maxx P',
    gist: 'Photographing meals makes daily macro and calorie tracking easy.',
    who: 'MaxxPitschke',
  },
  { title: 'Me encanta', gist: 'A short review in Spanish calling the app beautiful.', who: 'Kitty♥️Bonser' },
]

export const STACK = [
  { title: 'Mobile', items: ['React Native', 'Expo', 'Flutter', 'Flame', 'Dart', 'Swift', 'Kotlin'] },
  { title: 'Web', items: ['React', 'TypeScript', 'Tailwind', 'Vite'] },
  { title: 'Backend + data', items: ['Supabase', 'PostgreSQL', 'Firebase', 'Node', 'Express', 'Socket.IO', 'Stripe'] },
  { title: 'Ship it', items: ['Gemini', 'HealthKit', 'App Store Connect', 'Play Console', 'Netlify'] },
]
