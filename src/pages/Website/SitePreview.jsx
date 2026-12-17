import hero from '../../assets/website/hero.jpg'
import avatar from '../../assets/website/avatar.jpg'
import sealIcon from '../../assets/website/sealcheck-10.svg'
import planeIcon from '../../assets/website/paperplanetilt-9.svg'
import caretIcon from '../../assets/website/caretdown-8.svg'
import pinIcon from '../../assets/website/pushpin-7.svg'
import imageIcon from '../../assets/website/image-13.svg'
import smallImageIcon from '../../assets/website/image-11.svg'
import lockIcon from '../../assets/website/lock-8.svg'
import bigLockIcon from '../../assets/website/lock-13.svg'
import tinyLockIcon from '../../assets/website/lock-6.svg'
import playIcon from '../../assets/website/play-10.svg'
import sparkleIcon from '../../assets/website/sparkle-8.svg'
import lightningIcon from '../../assets/website/lightning-9.svg'
import videoIcon from '../../assets/website/videocamera-13.svg'

const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips']

const PLANS = [
  { name: 'Community', price: '₹199', text: 'Community posts & Lives' },
  { name: 'Inner Circle', price: '₹599', text: 'Everything + 1:1 access' },
]

// Grey image placeholder used throughout the sample feed.
function Tile({ small, locked, children }) {
  return (
    <div className={`tile ${locked ? 'tile--locked' : ''}`}>
      <img src={small ? smallImageIcon : imageIcon} alt="" width={small ? 20 : 24} height={small ? 20 : 24} />
      {children}
    </div>
  )
}

function Unlock({ icon = true }) {
  return (
    <span className="unlock">
      {icon && <img src={lockIcon} alt="" width="14" height="14" />}
      Unlock · ₹99
    </span>
  )
}

function Badge({ kind, children }) {
  return <span className={`post-badge post-badge--${kind}`}>{children}</span>
}

/*
  The sample creator website shown inside the browser frame.
  It is laid out at normal desktop size (1440px wide) and shrunk with CSS `zoom`,
  so the numbers below match a real page. `accent` and `font` come from the pickers.
*/
export default function SitePreview({ accent, font }) {
  return (
    <div className="site" style={{ '--accent': accent, fontFamily: `'${font}', sans-serif` }}>
      <header className="site__header">
        <nav className="site__nav">
          <span className="site__nav-item site__nav-item--on">Home</span>
          <span className="site__nav-item">Exclusive</span>
        </nav>
        <span className="site__login">Log In</span>
        <span className="site-btn">Join</span>
        <span className="site__share">
          <img src={planeIcon} alt="" width="16" height="16" />
        </span>
      </header>

      <div className="site__columns">
        {/* Column 1 — profile */}
        <div className="site__col1">
          <div className="site-profile">
            <div className="site-profile__hero">
              <img src={hero} alt="" />
            </div>
            <div className="site-profile__body">
              <img className="site-profile__avatar" src={avatar} alt="" />
              <p className="site-profile__name">
                Maya Chen
                <img src={sealIcon} alt="" width="18" height="18" />
              </p>
              <p className="site-profile__bio">
                Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that
                feels good, one mindful step at a time <strong>see more</strong>
              </p>
              <div className="site-profile__actions">
                <span className="site-btn">Send Enquiry</span>
                <span className="site-btn site-btn--outline">
                  Connect
                  <img src={caretIcon} alt="" width="14" height="14" />
                </span>
              </div>
            </div>
          </div>

          <div className="highlights">
            <p className="highlights__title">Highlights</p>
            <div className="highlights__row">
              {HIGHLIGHTS.map((h) => (
                <span className="highlights__item" key={h}>
                  <span className="highlights__thumb" />
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2 — posts */}
        <div className="site__col2">
          <div className="filters">
            <span className="filters__chip filters__chip--on">All</span>
            <span className="filters__chip">Members Only</span>
            <span className="filters__chip">Public</span>
          </div>
          <p className="feed__heading">Recent</p>

          <article className="post">
            <p className="post__meta">
              <span className="post__pinned">
                <img src={pinIcon} alt="" width="13" height="13" />
                Pinned
              </span>
              1h ago
            </p>
            <div className="grid grid--five">
              <Tile />
              <Tile small />
              <Tile small />
              <Tile small />
              <Tile small>
                <span className="tile__more">+3</span>
              </Tile>
            </div>
            <p className="post__title">Sunday market haul + what’s in my studio bag this week</p>
          </article>

          <article className="post">
            <p className="post__meta">2h ago</p>
            <p className="post__title">
              Three things I wish someone told me before my first year of teaching yoga: your body will not look like
              your students’ bodies, rest is a practice not a reward, and the...
            </p>
            <p className="post__more">see more</p>
          </article>

          <article className="post">
            <p className="post__meta">5h ago</p>
            <div className="grid grid--three">
              <Tile />
              <Tile />
              <Tile />
            </div>
            <p className="post__title">Studio shoot</p>
          </article>

          <article className="post">
            <p className="post__meta">18h ago</p>
            <div className="reel">
              <img src={videoIcon} alt="" width="26" height="26" />
              <span className="play">
                <img src={playIcon} alt="" width="18" height="18" />
              </span>
              <span className="duration">0:48</span>
            </div>
            <p className="post__title">Quick tip: reset your breath before a hard set</p>
          </article>

          <article className="post">
            <p className="post__meta post__meta--split">
              20h ago <Badge kind="new">New Post</Badge>
            </p>
            <p className="post__title">“Zone 2 cardio this week — who’s in?”</p>
          </article>

          <article className="post">
            <p className="post__meta post__meta--split">
              2 days ago
              <Badge kind="ppv">
                <img src={tinyLockIcon} alt="" width="11" height="11" />
                PPV
              </Badge>
            </p>
            <div className="video">
              <span className="duration duration--left">16:9</span>
              <img src={bigLockIcon} alt="" width="24" height="24" />
              <Unlock icon={false} />
              <span className="duration">0:32</span>
            </div>
            <p className="post__title">Full studio walkthrough + gear list (members bonus cut)</p>
          </article>

          <article className="post">
            <p className="post__meta">2d ago</p>
            <div className="poll">
              <span className="poll__bar" style={{ width: '65%' }} />
              <span className="poll__label">HIIT</span>
              <span className="poll__pct">62%</span>
            </div>
            <div className="poll">
              <span className="poll__bar" style={{ width: '40%' }} />
              <span className="poll__label">Yoga Flow</span>
              <span className="poll__pct">38%</span>
            </div>
            <p className="post__title">Which workout style should I cover next week?</p>
          </article>

          <article className="post">
            <p className="post__meta post__meta--split">
              4 days ago <Badge kind="members">Members</Badge>
            </p>
            <div className="grid grid--five">
              <Tile locked>
                <Unlock />
              </Tile>
              <Tile small locked />
              <Tile small locked />
              <Tile small locked />
              <Tile small locked />
            </div>
            <p className="post__title">Behind the scenes prepping for next month’s workshop</p>
          </article>
        </div>

        {/* Column 3 — announcement + subscriptions */}
        <div className="site__col3">
          <div className="event">
            <span className="event__circle" />
            <span className="event__chip">
              <span className="event__dot" />
              UPCOMING EVENT
            </span>
            <p className="event__title">
              Live Q&amp;A: Building a
              <br />
              Slow Morning Routine
            </p>
            <p className="event__date">Sun, Aug 24 · 7:00 PM</p>
            <span className="event__button">Set Reminder</span>
          </div>
          <div className="event__dots">
            <span className="event__dots-on" />
            <span />
            <span />
          </div>

          <div className="plans">
            <p className="plans__head">
              Subscriptions <span>View all ›</span>
            </p>
            {PLANS.map((p) => (
              <div className="plan" key={p.name}>
                <p className="plan__name">{p.name}</p>
                <p className="plan__price">
                  {p.price}
                  <span>/mo</span>
                </p>
                <p className="plan__text">{p.text}</p>
                <span className="site-btn site-btn--block">Subscribe</span>
              </div>
            ))}
            <span className="sticky-badge">
              <img src={sparkleIcon} alt="" width="14" height="14" />
              Create your own website
            </span>
          </div>
        </div>
      </div>

      <footer className="site__footer">
        <div className="site__footer-top">
          <span className="site__powered">
            <img src={lightningIcon} alt="" width="16" height="16" />
            Powered by Creator-O
          </span>
          <span className="site__subs">2.4K Subscribers</span>
        </div>
        <div className="site__footer-bottom">
          <span>© 2026 Maya Chen · creators.app/mayachen</span>
          <span className="site__create">Create your own website</span>
        </div>
      </footer>
    </div>
  )
}
