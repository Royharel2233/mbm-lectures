import { useEffect, useState } from 'react'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import LectureModal from '../components/LectureModal.jsx'
import { lectures } from '../data/lectures.js'

function modalImageSrcs(lecture) {
  if (lecture.modalImages !== undefined) return lecture.modalImages.map((img) => img.src)
  return lecture.image ? [lecture.image] : []
}

export default function Lectures() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    // Preload every lecture's modal image(s) in the background so the popup
    // never shows a blank/loading state when clicked.
    const preload = () => {
      lectures.forEach((lecture) => {
        modalImageSrcs(lecture).forEach((src) => {
          const img = new Image()
          img.src = src
        })
      })
    }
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
      item: {
        '@type': 'Event',
        name: l.title,
        description: l.description,
      },
    })),
  }

  function openLecture(lecture) {
    // Belt-and-suspenders: force-preload this lecture's images right away too,
    // in case the idle-callback background pass hasn't gotten to it yet.
    modalImageSrcs(lecture).forEach((src) => {
      const img = new Image()
      img.src = src
    })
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

      <h2 className="page-title">הרצאות, סיורים ומוצגים</h2>

      <p className="lectures-intro">
        המוזיאון המקראי הנייד מעמיד לרשותכם מבחר של 30 הרצאות מרתקות, מלוות
        במוצגים ארכאולוגים אותנטיים בני אלפי שנים, מאוסף פרטי שטרם הוצג במלואו,
        הממחישים ומנגישים את סיפורי המקרא בגובה העיניים ובשפה מובנת לכל. חוויה
        מעשירה ומרחיבת אופקים - מובטחת.
      </p>

      <ul className="lecture-grid">
        {lectures.map((lecture) => (
          <li key={lecture.slug} className="lecture-card">
            <button
              type="button"
              className="lecture-card__button"
              onClick={() => openLecture(lecture)}
              onMouseEnter={() => modalImageSrcs(lecture).forEach((src) => { const img = new Image(); img.src = src })}
              onFocus={() => modalImageSrcs(lecture).forEach((src) => { const img = new Image(); img.src = src })}
              aria-haspopup="dialog"
            >
              <img src={lecture.image} alt={lecture.title} loading="lazy" />
              <span>{lecture.title}</span>
            </button>
          </li>
        ))}
      </ul>

      {active && <LectureModal lecture={active} onClose={() => setActive(null)} />}
    </>
  )
}
