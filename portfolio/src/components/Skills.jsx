import { data } from '../data'
import styles from './Section.module.css'
import sk from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className={`${styles.section} ${sk.altBg}`}>
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <span className={styles.sectionTag}>What I know</span>
          <h2 className={styles.sectionTitle}>Skills & Tools</h2>
        </div>

        <div className={sk.grid}>
          {data.skills.map((cat) => (
            <div key={cat.category} className={sk.card}>
              <h3 className={sk.catTitle}>{cat.category}</h3>
              <div className={sk.tags}>
                {cat.items.map(item => (
                  <span key={item} className={sk.tag}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
