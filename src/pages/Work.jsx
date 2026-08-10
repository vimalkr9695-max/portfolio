import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import work1 from '../assets/images/work1.png'
import work2 from '../assets/images/work2.png'
import work3 from '../assets/images/work3.png'
import work4 from '../assets/images/work4.png'
import './Work.css'

const projects = [
  {
    image: work1,
    href: 'https://www.behance.net/gallery/253280443/Mealwise-app-design-case-study?platform=direct',
  },
  {
    image: work2,
    href: 'https://www.behance.net/gallery/252547651/REVO-APP-UI-CASE-STUDY?platform=direct',
  },
  {
    image: work3,
    href: 'https://www.behance.net/gallery/246135123/Foodly-Modern-Fast-Food-Website-UI',
  },
  {
    image: work4,
    href: 'https://www.behance.net/gallery/253307449/Spotify-Redesign',
  },
]

export default function Work() {
  return (
    <motion.div
      className="work-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Navbar />

      <section className="work-content">
        <h1 className="work-heading">SELECTED WORK</h1>

        <div className="work-list">
          {projects.map((p, i) => (
            <a
              key={i}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="work-card-link"
            >
              <img src={p.image} alt="" className="work-card-image" />
            </a>
          ))}
        </div>

        <a
          href="https://www.behance.net/vimalkr96"
          target="_blank"
          rel="noopener noreferrer"
          className="work-see-more"
        >
          See More
        </a>
      </section>
    </motion.div>
  )
}