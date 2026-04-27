import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react'
import { data } from '../data'
import styles from './Section.module.css'
import co from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className={`${styles.section} ${co.altBg}`}>
      <div className={styles.inner}>
        <div className={styles.sectionHead}>
          <span className={styles.sectionTag}>Get in touch</span>
          <h2 className={styles.sectionTitle}>Let's Connect</h2>
        </div>

        <div className={co.grid}>
          <div className={co.info}>
            <p className={co.subtitle}>
              I'm open to internship opportunities, freelance projects, and collaborations.
              Feel free to reach out — I'd love to hear from you!
            </p>

            <div className={co.links}>
              <a href={`mailto:${data.email}`} className={co.link}>
                <Mail size={18} className={co.linkIcon} />
                <span>{data.email}</span>
              </a>
              <a href={`tel:${data.phone}`} className={co.link}>
                <Phone size={18} className={co.linkIcon} />
                <span>{data.phone}</span>
              </a>
              <div className={co.link}>
                <MapPin size={18} className={co.linkIcon} />
                <span>{data.location}</span>
              </div>
              <a href={data.github} target="_blank" rel="noreferrer" className={co.link}>
                <Github size={18} className={co.linkIcon} />
                <span>github.com/piruthivi68</span>
              </a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className={co.link}>
                <Linkedin size={18} className={co.linkIcon} />
                <span>linkedin.com/in/piruthivi-shanth</span>
              </a>
            </div>
          </div>

          <div className={co.formWrap}>
            <form className={co.form} onSubmit={e => { e.preventDefault(); window.location.href = `mailto:${data.email}?subject=Hello Piruthivi!` }}>
              <div className={co.field}>
                <label className={co.label}>Your Name</label>
                <input className={co.input} type="text" placeholder="John Doe" required />
              </div>
              <div className={co.field}>
                <label className={co.label}>Your Email</label>
                <input className={co.input} type="email" placeholder="john@example.com" required />
              </div>
              <div className={co.field}>
                <label className={co.label}>Message</label>
                <textarea className={co.textarea} rows={5} placeholder="Hi Piruthivi, I'd like to discuss..." required />
              </div>
              <button type="submit" className={co.submit}>
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
