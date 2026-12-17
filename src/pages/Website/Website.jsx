import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SitePreview from './SitePreview.jsx'
import imageIcon from '../../assets/website/image-19.svg'
import cardIcon from '../../assets/website/creditcard-19.svg'
import linkIcon from '../../assets/website/linksimple-19.svg'
import './Website.css'

const COLORS = [
  { name: 'Purple', value: '#592eff' },
  { name: 'Charcoal', value: '#000100' },
  { name: 'Orange', value: '#ff4d00' },
  { name: 'Red', value: '#e9281f' },
]

const FONTS = ['Geist', 'Figtree', 'DM Sans', 'Urbanist']

const PERKS = [
  { icon: imageIcon, text: 'Post exclusive content for your subscribers' },
  { icon: cardIcon, text: 'Sell memberships & one-off unlocks' },
  { icon: linkIcon, text: 'Replace every other bio link with this one' },
]

// 3g — "Here's your website": live preview on the left, colour + font pickers on the right.
export default function Website() {
  const navigate = useNavigate()
  const [color, setColor] = useState(COLORS[0].value)
  const [font, setFont] = useState(FONTS[0])

  return (
    <div className="website">
      <header className="website__head">
        <h1 className="website__title">{"Here's your website"}</h1>
        <p className="website__subtitle">Preview and customize the look — you can always change this later.</p>
      </header>

      <div className="website__grid">
        <div className="browser">
          <div className="browser__bar">
            <span className="browser__dot" />
            <span className="browser__dot" />
            <span className="browser__dot" />
            <span className="browser__url">creators.app/aanya</span>
          </div>
          <div className="browser__page">
            <SitePreview accent={color} font={font} />
          </div>
        </div>

        <div className="website__side">
          <section className="customize">
            <h2 className="customize__title">Make it yours</h2>
            <p className="customize__text">Pick a look for your site. You can change this anytime.</p>

            <p className="customize__label">Color</p>
            <div className="swatches">
              {COLORS.map((c) => (
                <button
                  type="button"
                  key={c.name}
                  className={`swatch ${color === c.value ? 'swatch--on' : ''}`}
                  onClick={() => setColor(c.value)}
                  aria-pressed={color === c.value}
                >
                  <span className="swatch__ring">
                    <span className="swatch__color" style={{ background: c.value }} />
                  </span>
                  {c.name}
                </button>
              ))}
            </div>

            <p className="customize__label">Font</p>
            <div className="fonts">
              {FONTS.map((f) => (
                <button
                  type="button"
                  key={f}
                  className={`font-option ${font === f ? 'font-option--on' : ''}`}
                  onClick={() => setFont(f)}
                  aria-pressed={font === f}
                >
                  <span className="font-option__sample" style={{ fontFamily: `'${f}', sans-serif` }}>
                    Aa
                  </span>
                  {f}
                </button>
              ))}
            </div>
          </section>

          <ul className="perks">
            {PERKS.map((p) => (
              <li key={p.text}>
                <img src={p.icon} alt="" width="19" height="19" />
                {p.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="website__actions">
          <button type="button" className="website__primary" style={{ background: color }} onClick={() => navigate('/bookings')}>
            Complete Building the Website
          </button>
          <button type="button" className="website__secondary" onClick={() => navigate('/bookings')}>
            Skip to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
