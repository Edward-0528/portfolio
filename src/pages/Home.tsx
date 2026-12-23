import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { CORE_PLUS, COSMIC, CROSS_MY_WORDS, ONCE_A_LIAR, PERSON, POP_POP, REVIEWS, STACK, TOTAL_TESTS, VAULT } from '../site'

export function Home() {
  return (
    <>
      <Intro />
      <WorkIndex />
      <CorePlusSection />
      <VaultSection />
      <CosmicSection />
      <CrossMyWordsSection />
      <WebGamesSection />
      <Reviews />
      <Approach />
      <Stack />
      <Contact />
    </>
  )
}

/* ---------- small pieces ---------- */

/** A plain list of what an app does, each line with the tool behind it. */
function Features({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
  return (
    <dl className={`mt-8 divide-y text-[15px] ${dark ? 'divide-white/10 border-y border-white/10' : 'divide-line border-y border-line'}`}>
      {items.map(([what, how]) => (
        <div key={what} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
          <dt>{what}</dt>
          <dd className={dark ? 'text-white/60' : 'text-muted'}>{how}</dd>
        </div>
      ))}
    </dl>
  )
}

function Shot({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={`frame w-full rounded-[1.4rem] ${className}`} />
}

function AppTitle({ icon, name, what, id, light = false }: { icon: string; name: string; what: string; id: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <img src={icon} alt="" className={`size-14 rounded-[1rem] ${light ? 'ring-1 ring-white/15' : 'frame'}`} />
      <div>
        <h2 id={id} className="display text-[2.25rem] leading-none sm:text-[2.75rem]">
          {name}
        </h2>
        <p className={`mt-1.5 text-[16px] ${light ? 'text-white/70' : 'text-muted'}`}>{what}</p>
      </div>
    </div>
  )
}

function SectionHeading({ id, children, note }: { id: string; children: ReactNode; note?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="display text-[2.25rem] leading-[1.05] sm:text-[3rem]">
        {children}
      </h2>
      {note && <p className="mt-4 text-[17px] leading-relaxed text-muted">{note}</p>}
    </div>
  )
}

/* ---------- sections ---------- */

function Intro() {
  return (
    <section aria-labelledby="intro-title" className="wrap pt-20 pb-16 sm:pt-28 sm:pb-24">
      <h1 id="intro-title" className="display max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98]">
        I build mobile apps, ship them, and keep them running.
      </h1>
      <p className="mt-8 max-w-2xl text-[19px] leading-relaxed text-ink/80">
        I'm {PERSON.name}, a software engineer in {PERSON.location}. Four of my apps are on the App Store and Google Play,
        and two more play in any browser. I'm looking for a junior or associate engineering role.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#work" className="btn-primary">See the work</a>
        <a href={`mailto:${PERSON.email}`} className="btn-ghost">Email me</a>
      </div>
    </section>
  )
}

const INDEX = [
  { id: 'coreplus', icon: '/img/cp-icon-2026.webp', name: 'Core+', what: 'Pilates and home workouts', where: 'iOS and Android', since: '2025' },
  { id: 'vault', icon: '/img/vt-icon.webp', name: 'Vault TCG', what: 'Trading card scanner and marketplace', where: VAULT.onGooglePlay ? 'iOS and Android' : 'iOS, Android coming soon', since: '2026' },
  { id: 'cosmic', icon: '/img/cc-icon-2026.webp', name: 'Cosmic Cuties', what: 'Match-3 puzzle game', where: 'iOS and Android', since: '2026' },
  { id: 'crossmywords', icon: '/img/cmw-icon.webp', name: 'Cross My Words', what: 'Word search that teaches words', where: 'iOS and Android', since: '2026' },
  { id: 'oncealiar', icon: '/img/oal-icon.webp', name: 'Once a Liar', what: 'Party game for 3 to 12 players', where: 'Browser', since: '2025' },
  { id: 'poppop', icon: '/img/pp-icon.webp', name: 'Pop Pop', what: 'Live quiz game for groups', where: 'Browser', since: '2025' },
]

function WorkIndex() {
  return (
    <section aria-labelledby="work" className="wrap pb-24">
      <h2 id="work" className="label">Work</h2>
      <ul className="mt-4 border-t border-line">
        {INDEX.map((app) => (
          <li key={app.id} className="border-b border-line">
            <a href={`#${app.id}`} className="group grid grid-cols-[44px_1fr] items-center gap-x-4 gap-y-1 py-4 sm:grid-cols-[44px_1.1fr_1.6fr_1fr_60px]">
              <img src={app.icon} alt="" className="frame size-11 rounded-[0.75rem]" />
              <span className="text-[18px] font-semibold group-hover:underline group-hover:underline-offset-4">{app.name}</span>
              <span className="col-start-2 text-[15px] text-muted sm:col-start-auto">{app.what}</span>
              <span className="hidden text-[15px] text-muted sm:block">{app.where}</span>
              <span className="hidden text-right text-[15px] text-muted tabular-nums sm:block">{app.since}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function CorePlusSection() {
  return (
    <section aria-labelledby="coreplus" className="bg-core-950 text-white">
      <div className="wrap py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <AppTitle icon="/img/cp-icon-2026.webp" name="Core+" what="Pilates and home workouts" id="coreplus" light />
            <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-white/85">
              Pilates classes and workout plans that change every week based on how each session felt, real exercise
              demos, streaks, and meals logged from a photo. I'm the only engineer, so I own the design, code, data,
              releases and growth.
            </p>
            <Features
              dark
              items={[
                ['Plans that adapt every week', 'TypeScript engine'],
                ['Log a meal from a photo', 'Gemini behind a server proxy'],
                ['Home-screen widget', 'SwiftUI'],
                ['Apple Health and Health Connect sync', 'Swift and Kotlin'],
                ['Private by default', 'Postgres Row-Level Security'],
              ]}
            />
            <p className="mt-6 text-[15px] text-white/60">
              {CORE_PLUS.rating} stars from {CORE_PLUS.ratings} App Store ratings · {CORE_PLUS.releases} releases · {CORE_PLUS.tests} automated tests
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/work/core-plus" className="btn-light">Read the case study</Link>
              <a href={CORE_PLUS.appStore} className="btn-outline-light">App Store</a>
              <a href={CORE_PLUS.googlePlay} className="btn-outline-light">Google Play</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 self-center sm:gap-5" aria-hidden="true">
            <Shot src="/img/cp-listing-1.webp" className="!border-white/10" />
            <Shot src="/img/cp-listing-2.webp" className="mt-16 !border-white/10" />
          </div>
        </div>
      </div>
    </section>
  )
}

function VaultSection() {
  const onPlay = VAULT.onGooglePlay
  return (
    <section aria-labelledby="vault" className="wrap py-20 sm:py-28">
      <AppTitle icon="/img/vt-icon.webp" name="Vault TCG" what="Trading card scanner and marketplace" id="vault" />
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div className="rail flex gap-4 overflow-x-auto pb-2 sm:gap-5 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0" aria-label="Vault TCG App Store screenshots">
          {[
            ['vt-home', 'Home screen with the collection value and a scan button'],
            ['vt-prices', 'A card page with market prices and graded values'],
            ['vt-decks', 'Deck ideas built from the cards you own'],
          ].map(([file, alt]) => (
            <img key={file} src={`/img/${file}.webp`} alt={alt} loading="lazy" decoding="async" className="frame w-[200px] shrink-0 rounded-[1.4rem] sm:w-[220px] lg:w-full" />
          ))}
        </div>
        <div>
          <p className="text-[18px] leading-relaxed text-ink/85">
            Point the camera at a card, or a whole binder page, and get the exact print and what it's worth. Collectors
            build decks, track what they're hunting for, and buy and sell with each other. Card shops can run their
            counter on it. I took it from first commit to App Review in {VAULT.daysToStore} days.
          </p>
          <Features
            items={[
              ['Identify a card or binder page from a photo', 'Gemini behind a server proxy'],
              ['Prices for every finish', 'TCGplayer and eBay'],
              ['Marketplace that pays sellers', 'Stripe Connect'],
              ['Checkout counter for card shops', 'Stripe and Postgres'],
              ['Fixes reach phones the same day', 'EAS Update'],
            ]}
          />
          <p className="mt-6 text-[15px] text-muted">
            {VAULT.games} card games · {VAULT.tests} server tests · {onPlay ? 'iOS and Android' : 'iOS, coming soon to Google Play'}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/work/vault-tcg" className="btn-primary">Read the case study</Link>
            <a href={VAULT.appStore} className="btn-ghost">App Store</a>
            {onPlay && <a href={VAULT.googlePlay} className="btn-ghost">Google Play</a>}
            <a href={VAULT.web} className="btn-ghost">Website</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function CosmicSection() {
  return (
    <section aria-labelledby="cosmic" className="bg-cosmic-950 text-white">
      <div className="wrap py-20 sm:py-28">
        <img
          src="/img/cc-banner.webp"
          alt="Cosmic Cuties artwork: a winking ringed planet with a star, sun, moon and rocket"
          loading="lazy"
          className="w-full rounded-[1.75rem]"
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <AppTitle icon="/img/cc-icon-2026.webp" name="Cosmic Cuties" what="A relaxing match-3 puzzle game" id="cosmic" light />
            <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-white/85">
              {COSMIC.levels} levels, live events and in-app purchases, built in Flutter. It went from first commit to
              TestFlight in three weeks, with a bot that plays like a person to tune every level.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/work/cosmic-cuties" className="btn-light">Read the case study</Link>
              <a href={COSMIC.appStore} className="btn-outline-light">App Store</a>
              <a href={COSMIC.googlePlay} className="btn-outline-light">Google Play</a>
            </div>
          </div>
          <Features
            dark
            items={[
              ['A bot that plays like a person tunes the levels', 'Dart'],
              ['Tests fail if one tile teleports', `${COSMIC.tests} tests`],
              ['Live events without an app update', 'Server config'],
              ['Built from 15 written specs', 'Spec first'],
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function CrossMyWordsSection() {
  return (
    <section aria-labelledby="crossmywords" className="bg-cmw text-cmw-ink">
      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <AppTitle icon="/img/cmw-icon.webp" name="Cross My Words" what="Word search that teaches you words" id="crossmywords" />
          <p className="mt-8 max-w-xl text-[18px] leading-relaxed">
            Swipe across the grid to trace hidden words, learn what each one means, and keep a daily streak. When the
            original source code was lost, I rebuilt it from the shipped app.
          </p>
          <Features
            items={[
              ['Trace words in any direction', 'Flame engine'],
              ['A definition for all 574 words', 'Flutter and Riverpod'],
              ['Daily challenge and streak reminders', 'Local notifications'],
              ['Cloud save and Game Center', 'Firebase'],
            ]}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CROSS_MY_WORDS.appStore} className="btn-primary">App Store</a>
            <a href={CROSS_MY_WORDS.googlePlay} className="btn-ghost">Google Play</a>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 self-center sm:gap-4" aria-hidden="true">
          <Shot src="/img/cmw-find.webp" />
          <Shot src="/img/cmw-learn.webp" className="mt-10" />
          <Shot src="/img/cmw-streak.webp" className="mt-20" />
        </div>
      </div>
    </section>
  )
}

function WebGamesSection() {
  return (
    <section aria-labelledby="webgames" className="wrap py-20 sm:py-28">
      <SectionHeading id="webgames" note="No install: everyone joins from their own phone with a room code. Both servers are hosted free on Render, so the first game of the day can take up to a minute to start.">
        Two games for a room full of people
      </SectionHeading>
      <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-12">
        <article aria-labelledby="oncealiar">
          <a href={ONCE_A_LIAR.demo} className="block overflow-hidden rounded-[1.4rem] frame bg-white">
            <img
              src="/img/oal-lineup.webp"
              alt="Twelve Once a Liar characters in a police lineup under the line 'One of these suspects is lying'"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </a>
          <div className="mt-6 flex items-center gap-3">
            <img src="/img/oal-icon.webp" alt="" className="frame size-10 rounded-[0.7rem]" />
            <h3 id="oncealiar" className="display text-[1.75rem] leading-none">Once a Liar</h3>
          </div>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
            A social deduction game for 3 to 12 players. Everyone gets the secret word except the liar: give clues,
            argue, vote. Built with React, Node and Socket.IO, with one set of TypeScript types for client and server.
          </p>
          <a href={ONCE_A_LIAR.demo} className="btn-primary mt-6">Play the demo</a>
        </article>
        <article aria-labelledby="poppop">
          <a href={POP_POP.live} className="flex aspect-[16/10] items-end justify-center overflow-hidden rounded-[1.4rem] frame bg-[#ffe9dc] pb-6">
            {['tomato', 'jelly', 'pickle', 'donut'].map((k, i) => (
              <img key={k} src={`/img/pp-${k}.webp`} alt="" loading="lazy" className={`-mx-2 w-[24%] ${i % 2 ? 'mb-6' : ''}`} />
            ))}
          </a>
          <div className="mt-6 flex items-center gap-3">
            <img src="/img/pp-icon.webp" alt="" className="frame size-10 rounded-[0.7rem]" />
            <h3 id="poppop" className="display text-[1.75rem] leading-none">Pop Pop</h3>
          </div>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/85">
            A live quiz for classrooms and parties. The host puts a quiz on the big screen, players pick a sticker and
            race to answer, and scores update live. Type a topic and Gemini writes the quiz.
          </p>
          <a href={POP_POP.live} className="btn-primary mt-6">Play it</a>
        </article>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section aria-labelledby="reviews" className="border-y border-line bg-white">
      <div className="wrap py-20 sm:py-28">
        <SectionHeading
          id="reviews"
          note={
            <>
              Core+ has {CORE_PLUS.rating} stars from {CORE_PLUS.ratings} ratings on the App Store. A few of the reviews,
              shortened. <a href={CORE_PLUS.appStore} className="text-ink underline underline-offset-4">Read them all</a>
            </>
          }
        >
          What people say
        </SectionHeading>
        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {REVIEWS.map((r) => (
            <figure key={r.who} className="border-t border-line pt-6">
              <blockquote>
                <p className="text-[20px] font-medium leading-snug">“{r.title}”</p>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{r.gist}</p>
              </blockquote>
              <figcaption className="mt-4 text-[14px] text-muted">{r.who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  { title: 'Look at the data first', body: 'One SQL query across 83 accounts changed Core+ more than any hunch did.' },
  { title: 'Write the spec', body: 'Goal, rules, tests and what we are not doing, before any code.' },
  { title: 'Build in small steps', body: 'One task per git worktree, one change per commit.' },
  { title: 'Prove it works', body: `Read every diff, run the full suite, test on a real device. ${TOTAL_TESTS} automated tests across the apps.` },
]

function Approach() {
  return (
    <section aria-labelledby="approach" className="wrap py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading id="approach">How I work</SectionHeading>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {STEPS.map((s) => (
            <div key={s.title}>
              <dt className="text-[18px] font-semibold">{s.title}</dt>
              <dd className="mt-2 text-[16px] leading-relaxed text-muted">{s.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Stack() {
  return (
    <section aria-labelledby="stack" className="wrap pb-20 sm:pb-28">
      <div className="grid gap-12 border-t border-line pt-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20 sm:pt-28">
        <SectionHeading id="stack">What I build with</SectionHeading>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {STACK.map((g) => (
            <div key={g.title}>
              <dt className="text-[18px] font-semibold">{g.title}</dt>
              <dd className="mt-2 text-[16px] leading-relaxed text-muted">{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section aria-labelledby="contact" className="bg-ink text-white">
      <div className="wrap py-20 sm:py-28">
        <h2 id="contact" className="display max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] leading-[1]">
          I'm looking for a junior or associate engineering role.
        </h2>
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-white/75">
          React, React Native or full-stack, in Orange County or remote in the US. Before code, I spent eight years
          leading a team of 6+ at T-Mobile.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${PERSON.email}`} className="btn-light">{PERSON.email}</a>
          <a href={PERSON.linkedin} className="btn-outline-light">LinkedIn</a>
          <a href={PERSON.github} className="btn-outline-light">GitHub</a>
          <a href={PERSON.resume} className="btn-outline-light" download>Résumé (PDF)</a>
        </div>
      </div>
    </section>
  )
}
