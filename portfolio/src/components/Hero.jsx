import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react'
import { data } from '../data'
import styles from './Hero.module.css'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={`${styles.badge} animate-fadeUp`}>
            <span className={styles.dot} />
            Open to Internships & Freelance
          </div>

          <h1 className={`${styles.name} animate-fadeUp delay-1`}>
            Hi, I'm<br />
            <span className={styles.highlight}>Piruthivi</span><br />
            Shanthakumar
          </h1>

          <p className={`${styles.title} animate-fadeUp delay-2`}>
            {data.title} · Aspiring Software Engineer
          </p>

          <p className={`${styles.tagline} animate-fadeUp delay-3`}>
            {data.tagline}
          </p>

          <div className={`${styles.btns} animate-fadeUp delay-4`}>
            <button className={styles.btnPrimary} onClick={() => scrollTo('projects')}>
              View Projects
            </button>
            <button className={styles.btnOutline} onClick={() => scrollTo('contact')}>
              Get in Touch
            </button>
          </div>

          <div className={`${styles.socials} animate-fadeUp delay-5`}>
            <a href={data.github} target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${data.email}`} className={styles.socialLink} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className={`${styles.right} animate-fadeIn delay-3`}>
          <div className={styles.photoWrap}>
            <div className={styles.ring1} />
            <div className={styles.ring2} />
            <img
              src={data.photo}
              alt="Piruthivi Shanthakumar"
              className={styles.photo}
              onError={e => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            <div className={styles.photoFallback}>PS</div>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <span className={styles.statNum}>4+</span>
              <span className={styles.statLabel}>Projects</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>7+</span>
              <span className={styles.statLabel}>Certifications</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>3+</span>
              <span className={styles.statLabel}>Languages</span>
            </div>
          </div>
        </div>
      </div>

      <button className={styles.scroll} onClick={() => scrollTo('about')}>
        <ChevronDown size={20} />
      </button>
    </section>
  )
}
