import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import LectureModal from '../components/LectureModal.jsx'
import { lectures } from '../data/lectures.js'

function preloadImages(lecture) {
  lecture.modalImages.forEach(({ src }) => {
    const img = new Image()
    img.src = src
  })
}

export default function Lectures() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    // Preload every lecture's modal image(s) in the background so the popup
    // never shows a blank/loading state when clicked.
    const preload = () => lectures.forEach(preloadImages)
    const idle = window.requestIdleCallback ? window.requestIdleCallback(preload) : setTimeout(preload, 0)
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else clearTimeout(idle)
    }
  }, [])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    url: `${SITE_URL}/lectures`,
    itemListElement: lectures.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: l.title,
      url: `${SITE_URL}/lectures/${l.slug}`,
    })),
  }

  // A plain click opens the popup; the link itself leads to the lecture's own page
  // (used by search engines and by "open in new tab").
  function openLecture(event, lecture) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    // In case the idle-time preload has not reached this lecture yet.
    preloadImages(lecture)
    setActive(lecture)
  }

  return (
    <>
      <Seo
        title="הרצאות ומוצגים | mbm lectures | הרצאות והדרכות מקראיות | ISRAEL"
        description={
          'יהודה הראל הוא חוקר מקרא עצמאי, מורה דרך מוסמך ומדריך בארץ ובחו"ל למעלה מ-20 שנה. בואו לשמוע אחת מיותר מ-30 ההרצאות המרתקות והייחודיות שמציע המוזיאון בביתך. mbm lectures.'
        }
        path="/lectures"
        jsonLd={jsonLd}
      />

      <h1 className="page-title">הרצאות, סיורים ומוצגים</h1>

      <p className="lectures-intro">
        המוזיאון המקראי הנייד מציע מבחר גדול של הרצאות מרתקות, מלוות במוצגים
        ארכאולוגיים אותנטיים בני אלפי שנים, מאוסף פרטי שטרם הוצג במלואו,
        הממחישים ומנגישים את סיפורי המקרא בגובה העיניים ובשפה מובנת לכל. חוויה
        מעשירה ומרחיבת אופקים אצלכם בבית או בכל מקום שתבחרו.
      </p>

      <ul className="lecture-grid">
        {lectures.map((lecture) => (
          <li key={lecture.slug} className="lecture-card">
            <Link
              to={`/lectures/${lecture.slug}`}
              className="lecture-card__button"
              onClick={(event) => openLecture(event, lecture)}
              onMouseEnter={() => preloadImages(lecture)}
              onFocus={() => preloadImages(lecture)}
              aria-haspopup="dialog"
            >
              <span className="lecture-card__media">
                {lecture.card.map((img, i) => (
                  <img
                    key={i}
                    className={img.cut ? 'is-cut' : undefined}
                    src={img.src}
                    alt={i === 0 ? lecture.title : ''}
                    loading="lazy"
                  />
                ))}
              </span>
              <span className="lecture-card__title">{lecture.title}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="lectures-notes">
        <p className="lectures-notes__lead">
          ניתן להגיע למשרדי חברות - להצעת מחיר לקבוצות וארגונים{' '}
          <Link to="/organizations" className="link-strong">
            פנו אלינו
          </Link>
          .
        </p>
        <ul>
          <li>
            כל הרצאה מלווה במצגת שתכלול מוצגים עתיקים רלוונטיים. חלק מהמוצגים
            יוצגו בשולחן תצוגה שיאפשר התרשמות בלתי אמצעית מהפריטים העתיקים.
          </li>
          <li>אורך כל הרצאה כשעה וחצי. ניתן לקצר ולהאריך בהתאם לצורך.</li>
          <li>התמונות באתר הן מאוסף המוזיאון המקראי הנייד אלא אם צוין אחרת.</li>
        </ul>
        <p>
          מרצה: יהודה הראל – חוקר מקרא עצמאי, מורה דרך מוסמך בארץ ובחו&quot;ל,
          מייסד המוזיאון המקראי הנייד ומחבר הספר &quot;מדריך ההישרדות של עם
          ישראל&quot;.
        </p>
        <p>
          טלפון: <a href="tel:0558807139">055-8807139</a>
        </p>
      </section>

      {active && <LectureModal lecture={active} onClose={() => setActive(null)} />}
    </>
  )
}
