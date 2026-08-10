import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import CursorFace from '../components/CursorFace'
import ContactBlock from '../components/ContactBlock'
import mealwise from '../assets/images/mealwise.png'
import revo from '../assets/images/revo.png'
import './Home.css'

const HOME_LINE_PATH_D =
  "M1 405C7.95612 405 21.983 403.737 31.5381 400.549C42.1307 397.014 48.7373 390.985 61.1494 384.283C69.8399 379.591 77.4027 376.931 86.6425 372.47C95.4931 368.196 102.246 361.613 110.215 358.741C119.753 355.304 127.089 350.776 136.329 347.253C145.26 343.848 155.105 340.552 172.925 339.585C185.137 338.922 197.797 336.722 211.48 328.767C220.506 323.519 223.29 313.133 229.979 305.465C236.153 298.386 241.751 291.421 249.72 287.898C259.76 283.459 268.505 279.282 279.962 275.452C290.933 271.785 302.865 272.886 312.783 269.708C321.779 266.825 329.658 263.964 337.627 259.819C347.46 254.703 363.368 249.948 416.447 247.364C438.751 246.277 461.48 240.375 472.669 236.517C483.233 232.874 495.917 226.321 503.57 221.525C511.692 216.435 522.671 214.182 531.911 209.721C541.419 205.13 551.336 199.515 560.576 194.087C570.329 188.358 578.091 181.632 589.538 177.171C599.841 173.156 610.578 172.059 632.077 170.144C681.135 165.775 718.226 170.757 726.491 172.672C739.684 175.728 752.605 178.416 761.558 180.972C778.12 185.7 805.502 181.632 819.806 177.803C837.488 173.069 848.156 169.531 861.533 164.094C884.949 154.576 895.932 150.997 906.471 144.947C914.549 140.31 923.336 135.067 930.053 127.715C936.151 121.04 943.096 115.269 950.75 109.841C958.721 104.187 967.289 98.6878 977.494 89.7462C986.516 81.8413 998.516 80.8046 1007.76 76.0083C1016.01 71.7237 1026.53 68.6655 1050.7 67.3826C1065.7 66.5859 1081.95 65.4488 1094.06 68.0049C1106.07 70.5412 1115.09 71.1928 1127.16 73.433C1143.93 76.5467 1159.04 72.4948 1165.72 70.2642C1170.51 68.6655 1197.05 68.0145 1235.89 67.3826C1259.37 67.0006 1279.32 59.743 1302.65 53.0416C1314.71 49.5791 1323.39 47.6038 1331.36 43.4585C1340.14 38.8918 1349.49 34.852 1359.38 31.6449C1367.56 28.9947 1374.99 23.3638 1384.23 18.5675C1391.76 14.6586 1399.83 11.8757 1407.48 8.66859C1415.14 6.11247 1421.5 4.19778 1426.9 3.24043C1429.78 2.91494 1432.93 2.91494 1440 1.00024"

const expertiseItems = [
  {
    title: 'UI/UX Design',
    desc: 'Creating intuitive interfaces and meaningful user experiences for web and mobile applications.',
  },
  {
    title: 'Mobile App Design',
    desc: 'I create modern, functional mobile applications with a focus on usability, accessibility, and visual clarity.',
  },
  {
    title: 'Web Design',
    desc: 'I design responsive websites that balance aesthetics, performance, and an engaging user experience across all devices.',
  },
  {
    title: 'Product Redesign',
    desc: 'Improving existing digital products by identifying usability issues and designing more effective user experiences.',
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <>
      {/* FIXED: CursorFace wrapper - no whitespace, scrolls with content */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1440,
        margin: '0 auto',
        zIndex: 0,
        height: 0,
        overflow: 'visible',
      }}>
        <div style={{
          position: 'relative',
          transform: 'translateX(-50%)',
          marginLeft: '50%',
          width: 'fit-content',
        }}>
          <CursorFace />
        </div>
      </div>

      <motion.div
        className="home-page"
        style={{ position: 'relative', zIndex: 1 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <Navbar />

      <section className="home-hero">
        <h1 className="home-hero-name">Vimal K R</h1>
        <p className="home-hero-title">UI/UX Designer | Product Designer</p>
      </section>

      <section className="home-works">
        <h2 className="home-section-heading">MY WORKS</h2>
        <div className="home-works-grid">
          <a
            className="home-work-card"
            href="https://www.behance.net/gallery/253280443/Mealwise-app-design-case-study?platform=direct"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={mealwise} alt="MealWise app" className="home-work-image" />
            <p className="home-work-title">MealWise</p>
            <p className="home-work-subtitle">Food Expense Tracking Application</p>
          </a>
          <a
            className="home-work-card"
            href="https://www.behance.net/gallery/252547651/REVO-APP-UI-CASE-STUDY?platform=direct"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={revo} alt="Revo app" className="home-work-image" />
            <p className="home-work-title">Revo</p>
            <p className="home-work-subtitle">Workout &amp; Fitness Progress Tracking Application</p>
          </a>
        </div>
        <button className="home-pill-btn" onClick={() => navigate('/work')}>
          View More
        </button>
      </section>

      <section className="home-expertise">
        <h2 className="home-section-heading">EXPERTISE</h2>
        <div className="home-expertise-grid">
          {expertiseItems.map((item) => (
            <div className="expertise-card" key={item.title}>
              <p className="home-expertise-title">{item.title}</p>
              <p className="home-expertise-desc">{item.desc}</p>
            </div>
          ))}
        </div>
        <button className="home-pill-btn" onClick={() => navigate('/about')}>
          Learn More
        </button>
      </section>

      <section className="home-contact-section">
        <ContactBlock />
      </section>
      </motion.div>
    </>
  )
}