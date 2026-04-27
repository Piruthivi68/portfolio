import { MapPin, GraduationCap, Award, Users } from 'lucide-react'
import { data } from '../data'
import styles from './Section.module.css'
import ab from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <span className={styles.sectionTag}>About me</span>
          <h2 className={styles.sectionTitle}>Who I Am</h2>
        </div>

        <div className={ab.grid}>
          <div className={ab.bio}>
            <p>{data.bio}</p>
            <div className={ab.meta}>
              <span className={ab.metaItem}><MapPin size={14} />{data.location}</span>
              <span className={ab.metaItem}><GraduationCap size={14} />IIT · University of Westminster</span>
            </div>
          </div>

          <div className={ab.cards}>
            <div className={ab.card}>
              <GraduationCap size={20} className={ab.cardIcon} />
              <strong>Education</strong>
              <p>BSc (Hons) Computer Science — IIT, affiliated with University of Westminster</p>
            </div>
            <div className={ab.card}>
              <Award size={20} className={ab.cardIcon} />
              <strong>Experience</strong>
              <p>Web Development Intern at CodeVeda Technologies</p>
            </div>
            <div className={ab.card}>
              <Users size={20} className={ab.cardIcon} />
              <strong>Leadership</strong>
              <p>Head Prefect · Hult Prize Volunteer 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
