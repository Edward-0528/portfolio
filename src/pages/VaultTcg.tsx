import { Link } from 'react-router'
import { Phone } from '../components/Phone'
import { Stat } from '../components/Stat'
import { Story } from '../components/Story'
import { VAULT, vaultOnPlay } from '../site'

const TIMELINE = [
  { when: 'Nov 13, 2026', what: 'First commit. Card search, scanning with Gemini, a deck builder, proxy printing and over-the-air updates all landed the same day.' },
  { when: 'Nov 19', what: 'Accounts, a monthly scan allowance, Vault Pro subscriptions and collection sync across phones.' },
  { when: 'Nov 25', what: 'Version 1.1.0 sent to App Review, 12 days after the first commit. Approved two days later.' },
  { when: 'Dec 4–6', what: 'Stripe checkout, a web admin, and a marketplace with a cart, seller applications and push alerts. Abuse and checkout limits went live too.' },
  { when: 'Dec 7–8', what: '1.4.0: a pack opening drawn in Skia, Vault\'s own card shelf, seller ratings, payouts, and share links for binders.' },
  { when: 'Dec 14', what: 'A security audit of the whole app, with the serious findings fixed the same day. Store mode for card shops: stock, reports and a cash drawer.' },
  { when: 'Dec 16–17', what: '1.4.0 live on the App Store. Store mode opened to every shop by an over-the-air update, and graded prices moved to eBay.' },
  { when: 'Dec 25', what: 'Google Play launch, after the 14-day closed test Google requires.' },
]

const PRACTICES = [
  {
    title: 'Testing',
    body: '271 automated tests on the server: payments and webhooks, payout holds, rate limits, price matching and sales tax. The shop till\'s SQL is tested against a local Postgres before any migration goes live.',
  },
  {
    title: 'Money and trust',
    body: 'Payments go through Stripe Connect, so Vault never holds card details. Sellers\' money is held until the buyer has had time to report a problem. Checkout limits and a declined-card pause stop people testing stolen cards.',
  },
  {
    title: 'Keys stay on the server',
    body: '25 Supabase Edge Functions hold every secret: Gemini, Stripe, eBay and the shipping label service. Postgres Row-Level Security decides who sees what, so the app only asks.',
  },
  {
    title: 'Shipping fast, safely',
    body: 'JavaScript fixes reach phones through EAS Update the same day. Anything that adds native code gets a new store build, so an update never reaches an app that can\'t run it.',
  },
]

export function VaultTcg() {
  const onPlay = vaultOnPlay()
  return (
    <>
      <header className="border-b-[3px] border-ink bg-vault-950 text-white">
        <div className="wrap pt-12 pb-16 sm:pt-16">
          <Link to="/#vault" className="text-sm font-semibold text-white/70 hover:text-white">
            ← All work
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="flex items-center gap-4">
                <img src="/img/vt-icon.webp" alt="" className="size-16 rounded-2xl" />
                <p className="eyebrow !text-vault-mint">
                  Case study · {onPlay ? 'Live on iOS and Android' : 'Live on iOS, Android on Dec 25'}
                </p>
              </div>
              <h1 className="display mt-6 text-5xl leading-[1.05] sm:text-7xl">
                Vault TCG: a card scanner that grew a <em className="text-vault-mint">marketplace</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/75">
                It started as a way to scan a trading card and see what it's worth. Five weeks later it's a collection
                manager, a deck builder, a marketplace that pays sellers, and a checkout counter for card shops. I'm the
                only engineer, and real money moves through it, so most of this page is about trust.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={VAULT.appStore} className="btn bg-vault-mint text-ink hover:bg-white">
                  App Store ↗
                </a>
                {onPlay && (
                  <a href={VAULT.googlePlay} className="btn border border-white/25 hover:bg-white/10">
                    Google Play ↗
                  </a>
                )}
                <a href={VAULT.web} className="btn border border-white/25 hover:bg-white/10">
                  Website ↗
                </a>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 self-end">
              <Stat dark value={VAULT.daysToStore} label="days from first commit to App Review" />
              <Stat dark value={VAULT.commits} label="commits since Nov 13, 2026" />
              <Stat dark value={VAULT.tests} label="automated server tests" />
              <Stat dark value={VAULT.games} label="card games it scans" />
            </dl>
          </div>
        </div>

        <div className="rail flex gap-5 overflow-x-auto px-5 pb-14 sm:px-8 lg:justify-center" aria-label="Vault TCG App Store screenshots">
          {[
            ['vt-home', 'Know what your cards are worth: the home screen with the collection value and top cards'],
            ['vt-prices', 'Real market prices: low, mid, high and recent sales for a card, plus graded values'],
            ['vt-search', 'Search any card across every game, with filters for set, rarity and price'],
            ['vt-finishes', 'A price for every finish: normal, holofoil, reverse holo and 1st edition'],
            ['vt-decks', 'Build decks from what you own: tournament deck ideas and community decks'],
            ['vt-pro', 'Vault Pro: unlimited scans, value history and price alerts'],
          ].map(([file, alt]) => (
            <Phone key={file} src={`/img/${file}.webp`} alt={alt} framed={false} className="w-[200px] sm:w-[220px]" />
          ))}
        </div>
      </header>

      <section className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow">My role</p>
          <p className="mt-3 text-lg">Solo founder and engineer: product, design, app, server, payments, store listings and support.</p>
          <p className="eyebrow mt-8">Stack</p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            React Native 0.88 on Expo SDK 58 with Expo Router, TypeScript, React Native Skia and Reanimated. Supabase
            (PostgreSQL, Row-Level Security, Edge Functions, cron). Gemini for card recognition. Stripe Connect and Stripe
            Terminal, RevenueCat, EAS Build, Submit and Update, Node test runner.
          </p>
        </div>
        <div>
          <p className="eyebrow">How it came to life</p>
          <ol className="mt-5 border-l-[3px] border-ink">
            {TIMELINE.map((t) => (
              <li key={t.when} className="relative pb-6 pl-6 last:pb-0">
                <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-accent" aria-hidden="true" />
                <p className="text-sm font-semibold">{t.when}</p>
                <p className="text-[15px] text-muted">{t.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="stories" className="wrap pb-8">
        <p className="eyebrow">Challenges</p>
        <h2 id="stories" className="display mt-3 text-4xl sm:text-5xl">
          What went wrong, and what I did about it
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          A free app that calls a paid AI model and moves other people's money has two ways to fail: it gets abused, or
          it loses someone's trust. Most of these stories are about one or the other.
        </p>

        <Story
          index={1}
          title="Every free scan costs real money"
          problem={
            <>
              Each scan is a paid call to an AI model. A free tier counted per account is easy to farm: make new
              accounts, fake a new phone, or script a burst of scans.
            </>
          }
          approach={
            <>
              I counted free scans per phone as well as per account, and added limits per minute and per day for each
              account, phone and IP address, plus one ceiling for the whole app. The numbers live in a database table, so
              I can change them without shipping anything. One detail mattered: the app retries scans that come back
              with "limit" or "429", so the daily-limit message avoids both, or the app would have retried forever.
            </>
          }
          result="A hard ceiling on what one person, or the whole app, can spend in a day, plus a daily alert when someone hits it."
          tags={['Rate limiting', 'PostgreSQL', 'Cost control']}
        />

        <Story
          index={2}
          title="Should free scans be cut from 75 to 30?"
          problem="Scans cost money, so tightening the free tier looked like an easy saving."
          approach={
            <>
              I checked the usage table before touching the number. No free account had gone past{' '}
              <strong>10 scans</strong> in a month, so a cut would have saved nothing and made the app look stingier
              than its competitors. I wrote down when to look again: with a few hundred free accounts, measure who hits
              the limit and whether they upgrade, and try 50 before 30.
            </>
          }
          result="The limit stayed at 75. One query replaced a guess, and the next decision already has its test written down."
          tags={['Product thinking', 'SQL', 'Pricing']}
        />

        <Story
          index={3}
          title="Auditing my own marketplace"
          problem="Collectors pay each other through Vault. If one part of the money flow can be gamed, I'm the one who pays for it."
          approach={
            <>
              I audited the whole app as if I were attacking it. The worst finding: a seller could be paid out before
              the buyer had the card, so a scammer could take the money and disappear. Seller money is now held for
              7 days after payment, 14 for sellers with fewer than 5 sales. Another: Store mode was switched on in the
              app, but not checked on the server. I moved that switch into the database, where every shop request
              checks it first.
            </>
          }
          result="The serious findings were fixed and live the same day, and nearly all of the rest followed within hours."
          media={<Phone src="/img/vt-prices.webp" alt="Vault card page with market prices, recent sales and graded values" caption="Prices people pay real money on" />}
          tags={['Security', 'Stripe Connect', 'Threat modeling']}
        />

        <Story
          index={4}
          title="A price source shut the door"
          problem="Graded card prices came from a public price site. Overnight it put Vault's server behind a bot check, and every graded price in the app came back empty."
          approach={
            <>
              Getting around a bot check is the wrong fix, and it would break again next week. I moved graded prices to
              eBay's official API instead. That turned up a second bug: card numbers with zeros after letters, like{' '}
              <code className="rounded bg-white px-1">OP01-024</code>, matched no listing titles, so One Piece cards
              had no eBay prices at all. I fixed the matching and added tests for those numbers.
            </>
          }
          result="Graded prices came back through an API Vault is allowed to use, and a whole game's prices started working."
          tags={['Third-party APIs', 'Resilience', 'Regression tests']}
        />

        <Story
          index={5}
          title="Rejected by App Review"
          problem="Version 1.4.0 was rejected under guideline 3.1.1. Apple read the promo code field, built for creators' referral codes, as a way to unlock content without in-app purchase."
          approach={
            <>
              The field didn't unlock anything, but arguing would have cost days. The same day, I hid it on iOS in an
              over-the-air update, so phones already running Vault lost it too, and told App Review it was gone.
              Creator discounts already ran through Apple's own subscription offer codes, so nothing was lost.
            </>
          }
          result="1.4.0 was approved and went live on December 16, two days after the rejection."
          tags={['App Store guidelines', 'Release engineering']}
        />

        <Story
          index={6}
          title="One login for two apps"
          problem="Vault shares its sign-in with Core+, my other app, to avoid paying for a third database. Deleting a Vault account could have deleted someone's Core+ login."
          approach={
            <>
              Accounts made in Vault are tagged as Vault accounts. Account deletion only removes the login when that tag
              is there, so a Core+ user who tried Vault keeps their Core+ account. Shared settings get checked against
              both apps: when I raised the minimum password length, I shipped the app change first, then changed the
              server.
            </>
          }
          result="One sign-in system for two apps, with no way for one app to delete the other's users."
          tags={['Auth', 'Data ownership', 'Cost trade-offs']}
        />

        <Story
          index={7}
          title="An update that must not reach old phones"
          problem="The new pack opening needed React Native Skia, which is native code. An over-the-air update with Skia in it would crash every phone still on the older build."
          approach={
            <>
              Updates are tied to the app version, so I shipped the pack opening in a new store build, 1.4.0, with its
              own update channel. Fixes for older phones were built from a separate base without Skia. When macOS
              cleaned up the temporary folder holding one of those bases, I lost unpushed work. Since then, every base
              lives in a git worktree on a pushed branch.
            </>
          }
          result="Two app versions get updates side by side, and a cleanup can't wipe out the work again."
          tags={['EAS Update', 'Native modules', 'Lessons learned']}
        />
      </section>

      <section className="border-y-[3px] border-ink bg-white">
        <div className="wrap py-16">
          <p className="eyebrow">Inside the product</p>
          <h2 className="display mt-3 text-4xl">From one scan to a whole collection</h2>
          <p className="mt-4 max-w-2xl text-muted">
            Scan a card or a binder page, see every finish's price, file it in binders that fill themselves, then build
            decks from what you own and buy what's missing.
          </p>
          <div className="rail mt-10 flex gap-6 overflow-x-auto pb-4">
            <Phone src="/img/vt-home.webp" alt="Vault home screen with the collection value and a scan button" caption="Scan and see the value" framed={false} className="w-[220px]" />
            <Phone src="/img/vt-finishes.webp" alt="Prices for each finish of a card" caption="Every finish priced" framed={false} className="w-[220px]" />
            <Phone src="/img/vt-search.webp" alt="Search results across card games" caption="Search every game" framed={false} className="w-[220px]" />
            <Phone src="/img/vt-decks.webp" alt="Deck ideas built from cards you own" caption="Decks from what you own" framed={false} className="w-[220px]" />
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <p className="eyebrow">Engineering practices</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {PRACTICES.map((p) => (
            <div key={p.title} className="brut shadow-hard rounded-2xl bg-white p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 brut shadow-hard-lg rounded-3xl bg-vault-950 p-8 text-white sm:p-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="display text-3xl sm:text-4xl">What I'd do differently</h2>
          <ul className="space-y-4 text-white/80">
            <li>
              <strong className="text-white">Audit before the money flows, not after.</strong> The payout hold should
              have shipped with the marketplace on day one.
            </li>
            <li>
              <strong className="text-white">Use official data sources from the start.</strong> A price feed I'm not
              allowed to depend on will stop working at the worst time.
            </li>
            <li>
              <strong className="text-white">Push every branch, every day.</strong> Work that only lives on one laptop
              isn't saved.
            </li>
          </ul>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <Link to="/work/cosmic-cuties" className="btn-primary">
            Next: Cosmic Cuties →
          </Link>
          <Link to="/#process" className="text-sm underline underline-offset-4">
            How I build and ship
          </Link>
        </div>
      </section>
    </>
  )
}
