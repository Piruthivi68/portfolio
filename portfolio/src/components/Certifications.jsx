import { Award } from 'lucide-react'
import { data } from '../data'
import styles from './Section.module.css'
import ce from './Certifications.module.css'

export default function Certifications() {
  return (
    <section id="certifications" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <span className={styles.sectionTag}>Credentials</span>
          <h2 className={styles.sectionTitle}>Courses & Certifications</h2>
        </div>

        <div className={ce.grid}>
          {data.certifications.map(c => (
            <div key={c.name} className={ce.card}>
              <Award size={18} className={ce.icon} />
              <div>
                <div className={ce.name}>{c.name}</div>
                <div className={ce.meta}>{c.issuer} · {c.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
