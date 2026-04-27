import { Briefcase, GraduationCap } from 'lucide-react'
import { data } from '../data'
import styles from './Section.module.css'
import ex from './Experience.module.css'

export default function Experience() {
  return (
    <section id="experience" className={`${styles.section} ${ex.altBg}`}>
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <span className={styles.sectionTag}>My journey</span>
          <h2 className={styles.sectionTitle}>Experience & Education</h2>
        </div>

        <div className={ex.grid}>
          <div>
            <h3 className={ex.colTitle}><Briefcase size={16} /> Work Experience</h3>
            {data.experience.map(e => (
              <div key={e.role} className={ex.item}>
                <div className={ex.dot} />
                <div className={ex.content}>
                  <div className={ex.role}>{e.role}</div>
                  <div className={ex.company}>{e.company}</div>
                  <div className={ex.period}>{e.period}</div>
                  <ul className={ex.bullets}>
                    {e.bullets.map(b => <li key={b}>{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className={ex.colTitle}><GraduationCap size={16} /> Education</h3>
            {data.education.map(e => (
              <div key={e.degree} className={ex.item}>
                <div className={ex.dot} />
                <div className={ex.content}>
                  <div className={ex.role}>{e.degree}</div>
                  <div className={ex.company}>{e.institution}</div>
                  <div className={ex.period}>{e.period}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
