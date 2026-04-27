import { Github, Linkedin, Mail } from 'lucide-react'
import { data } from '../data'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.logo}>PS<span>.</span></div>
        <p className={styles.copy}>© 2026 Piruthivi Shanthakumar · Built with React</p>
        <div className={styles.socials}>
          <a href={data.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
          <a href={data.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
          <a href={`mailto:${data.email}`} aria-label="Email"><Mail size={16} /></a>
        </div>
      </div>
    </footer>
  )
}
