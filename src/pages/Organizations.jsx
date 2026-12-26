import { Link } from 'react-router-dom'
import Seo, { SITE_URL } from '../components/Seo.jsx'
import { lectures } from '../data/lectures.js'

const audiences = [
  {
    heading: 'הרצאות העשרה לחברות הייטק',
    text: 'הפסקה מהמסכים: הרצאה במשרדי החברה, עם חפצים אמיתיים בני אלפי שנים. מתאימה ליום גיבוש, להרצאת צהריים, לאירוע חג או לרווחת העובדים.',
    slugs: ['aleph-to-tav', 'how-to-make-money', 'espionage-ancient-world', 'brief-history-of-humanity'],
  },
  {
    heading: 'הרצאות לארגוני מורים וצוותי הוראה',
    text: 'העשרה לחדר המורים, ליום היערכות או להשתלמות צוות: המקורות, הנביאים והשאלות שמעסיקות כל מי שמלמד תנ"ך, לצד מוצגים שאפשר לראות מקרוב.',
    slugs: ['ancient-sources-of-the-bible', 'let-there-be-light', 'stories-of-the-prophets', 'challenging-the-sages'],
  },
  {
    heading: 'הרצאות לארגוני מהנדסים',
    text: 'איך נבנו, נכתבו ונוצרו הדברים: התפתחות הכתב, המטבעות, כלי המתכת והמצאות ששינו את פני האנושות, לאורך אלפי שנים.',
    slugs: ['brief-history-of-humanity', 'aleph-to-tav', 'menorah-to-emblem', 'jerusalemite-in-love'],
  },
]

export default function Organizations() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'הרצאות לחברות וארגונים',
    url: `${SITE_URL}/organizations`,
    areaServed: 'IL',
    provider: { '@type': 'Person', name: 'יהודה הראל', telephone: '055-8807139' },
  }

  return (
    <>
      <Seo
        title="הרצאות לחברות וארגונים | הייטק, מורים ומהנדסים | יהודה הראל"
        description="הרצאות העשרה במשרדי החברה לעובדי הייטק, לארגוני מורים ולארגוני מהנדסים, עם מוצגים ארכאולוגיים אותנטיים. פנו אלינו להצעת מחיר לקבוצות."
        path="/organizations"
        jsonLd={jsonLd}
      />

      <div className="org-page">
        <h1 className="page-title">הרצאות לחברות וארגונים</h1>
        <p className="org-page__lead">
          ניתן להגיע למשרדי חברות - להצעת מחיר לקבוצות וארגונים פנו אלינו.
        </p>
        <p>
          המוזיאון המקראי הנייד מביא את המוזיאון אליכם: הרצאה של כשעה וחצי (אפשר
          לקצר או להאריך), מצגת, ושולחן תצוגה עם פריטים עתיקים מאוסף פרטי. בלי
          הסעות ובלי כרטיסי כניסה.
        </p>

        {audiences.map((audience) => (
          <section key={audience.heading}>
            <h2>{audience.heading}</h2>
            <p>{audience.text}</p>
            <ul>
              {audience.slugs.map((slug) => (
                <li key={slug}>
                  <Link to={`/lectures/${slug}`} className="link-strong">
                    {lectures.find((l) => l.slug === slug).title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p>
          אפשר גם לבנות <Link to="/lectures/private-tours" className="link-strong">הרצאה בתפירה אישית</Link>{' '}
          לקהל שלכם.
        </p>

        <h2>להצעת מחיר</h2>
        <p>
          יהודה הראל, חוקר מקרא עצמאי ומורה דרך מוסמך.
          <br />
          טלפון: <a href="tel:0558807139">055-8807139</a>
          <br />
          אימייל:{' '}
          <a href="mailto:yehuda694@gmail.com?subject=%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8%20%D7%9C%D7%90%D7%A8%D7%92%D7%95%D7%9F">
            yehuda694@gmail.com
          </a>
        </p>
      </div>
    </>
  )
}
