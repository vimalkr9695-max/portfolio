import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import ContactBlock from '../components/ContactBlock'
import portrait from '../assets/images/portrait.jpg'
import './About.css'

const designSkills = ['Figma', 'Framer', 'Adobe Photoshop', 'Adobe Illustrator']
const devSkills = ['HTML', 'CSS', 'PYTHON']

export default function About() {
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Navbar />

      <section className="intro-section">
        <img src={portrait} alt="Vimal K R" className="portrait" />
        <div className="intro-text">
          <div className="intro-heading-block">
            <p className="eyebrow">About</p>
            <h1 className="intro-heading">
              Designing with purpose, learning with curiosity.
            </h1>
          </div>
          <div className="intro-body-block">
            <p className="body-text">
             Hi there, I'm Vimal. Welcome to my little corner of the internet. I'm passionate about creating digital experiences that are simple, intuitive, and meaningful. I enjoy turning ideas into clean, user focused designs that not only look good but also solve real problems. For me, great design is about understanding people, paying attention to the smallest details, and creating experiences that feel natural from the very first interaction.
            </p>
            <p className="body-text">
              I believe every project is an opportunity to learn, improve, and create something valuable. With a blend of creativity and logical thinking, I enjoy designing products that balance aesthetics with functionality. Whether it's a mobile app, a website, or a complete user experience, my goal is always to craft designs that leave a positive and lasting impression on the people who use them.
            </p>
          </div>
        </div>
      </section>

      <a href="/resume.pdf" download className="resume-btn">
        DOWNLOAD RESUME
      </a>

      <section className="text-section">
        <h2 className="section-heading">HOW I DESIGN</h2>
        <p className="body-text light">
          I believe good design begins with understanding people, not
          screens. Before thinking about colors or layouts, I try to
          understand the problem, the users, and what they're actually
          trying to achieve. Every interface should make life a little
          easier.
        </p>
        <p className="body-text light">
          My process starts with research and exploration. I sketch ideas,
          create wireframes, build prototypes in Figma, and refine every
          detail through iteration. I enjoy transforming complex ideas into
          simple, intuitive experiences that feel natural to use.
        </p>
      </section>

      <section className="text-section">
        <h2 className="section-heading">BEYOND DESIGN</h2>
        <p className="body-text light">
          When I'm not designing interfaces, you'll often find me sketching
          pencil portraits or sculpting clay models. Creating with my hands
          has taught me that every great piece begins with patience,
          observation, and countless small refinements.
        </p>
        <p className="body-text light">
          Whether I'm shaping clay, drawing a portrait, or designing a
          digital experience, I believe meaningful work isn't created all
          at once — it evolves through curiosity, consistency, and the
          willingness to improve every day.
        </p>
      </section>

      <section className="text-section">
        <h2 className="section-heading">EDUCATION</h2>
        <div className="edu-entry">
          <div className="edu-row">
            <span className="edu-title">Master In Computer Application (MCA)</span>
            <span className="edu-years">2025-Present</span>
          </div>
          <p className="edu-place">College of Engineering Chengannur</p>
        </div>
        <div className="edu-divider" />
        <div className="edu-entry">
          <div className="edu-row">
            <span className="edu-title">B.Sc Computer Science</span>
            <span className="edu-years">2021-2024</span>
          </div>
          <p className="edu-place">Prajyoti Niketan College, Pudukad</p>
        </div>
        <div className="edu-divider" />
      </section>

      <section className="stack-section">
        <div className="stack-group">
          <div className="stack-heading-row">
            <h2 className="section-heading">MY STACK</h2>
            <p className="stack-label">Design</p>
          </div>
          <div className="stack-row">
            {designSkills.map((skill) => (
              <span className="stack-pill" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="stack-group">
          <p className="stack-label">Development</p>
          <div className="stack-row">
            {devSkills.map((skill) => (
              <span className="stack-pill" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section">
        <ContactBlock />
      </section>
    </motion.div>
  )
}