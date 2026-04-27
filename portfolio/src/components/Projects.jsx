import { Github, ExternalLink } from 'lucide-react'
import { data } from '../data'
import styles from './Section.module.css'
import pr from './Projects.module.css'

const colorMap = {
  purple: pr.tagPurple,
  teal: pr.tagTeal,
  coral: pr.tagCoral,
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <span className={styles.sectionTag}>What I've built</span>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
        </div>

        <div className={pr.grid}>
          {data.projects.map((p) => (
            <div key={p.name} className={pr.card}>
              <div className={pr.cardTop}>
                <div className={pr.year}>{p.year}</div>
                <div className={pr.links}>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className={pr.iconLink} aria-label="GitHub">
                      <Github size={16} />
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className={pr.iconLink} aria-label="Demo">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
              <h3 className={pr.name}>{p.name}</h3>
              <p className={pr.desc}>{p.description}</p>
              <div className={pr.tags}>
                {p.tags.map(t => (
                  <span key={t} className={`${pr.tag} ${colorMap[p.color] || pr.tagPurple}`}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
