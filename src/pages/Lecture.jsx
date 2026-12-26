import { Link, useParams } from 'react-router-dom'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import NotFound from './NotFound.jsx'
import { lectures } from '../data/lectures.js'

function summary(text) {
  return text.length <= 155 ? text : `${text.slice(0, text.lastIndexOf(' ', 152))}...`
}

export default function Lecture() {
  const { slug } = useParams()
  const lecture = lectures.find((l) => l.slug === slug)
  if (!lecture) return <NotFound />

  const images = lecture.modalImages.length ? lecture.modalImages : lecture.card
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: lecture.title,
    description: lecture.description,
    url: `${SITE_URL}/lectures/${lecture.slug}`,
    areaServed: 'IL',
    provider: { '@type': 'Person', name: 'יהודה הראל', telephone: '055-8807139' },
  }

  return (
    <>
      <Seo
        title={`${lecture.title} | הרצאה עם מוצגים עתיקים | יהודה הראל`}
        description={summary(lecture.description)}
        path={`/lectures/${lecture.slug}`}
        image={`${SITE_URL}${images[0].src}`}
        jsonLd={jsonLd}
      />

      <article className="lecture-page">
        <h1 className="page-title">{lecture.title}</h1>

        <div className="modal__images">
          {images.map((img, i) => (
            <figure key={i} className="modal__figure">
              <img className="modal__image" src={img.src} alt={img.caption || lecture.title} />
              {img.caption && <figcaption className="modal__caption">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>

        <p className="modal__description">{lecture.description}</p>

        <p>
          ההרצאה נמשכת כשעה וחצי, מלווה במצגת ובמוצגים עתיקים, ומגיעה אליכם הביתה,
          למשרד או לכל מקום שתבחרו.
        </p>
        <p>
          להזמנה: <a href="tel:0558807139">055-8807139</a> ·{' '}
          <Link to="/contact" className="link-strong">
            צור קשר
          </Link>{' '}
          ·{' '}
          <Link to="/organizations" className="link-strong">
            לחברות וארגונים
          </Link>
        </p>
        <p>
          <Link to="/lectures">לכל ההרצאות</Link>
        </p>
      </article>
    </>
  )
}
