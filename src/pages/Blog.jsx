import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import blogPosts from '../data/blogPosts'
import './Blog.css'

export default function Blog() {
  return (
    <motion.div
      className="blog-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Navbar />

      <section className="blog-content">
        <h1 className="blog-heading">BLOG</h1>
        <p className="blog-subheading">
          Thoughts on design, code, and everything in between.
        </p>

        <div className="blog-list">
          {blogPosts.map((post) => (
            <Link to={`/blog/${post.slug}`} key={post.slug} className="blog-card">
              <div className="blog-card-top">
                <span className="blog-card-tag">{post.tag}</span>
                <span className="blog-card-date">{post.date}</span>
              </div>
              <h2 className="blog-card-title">{post.title}</h2>
              <p className="blog-card-excerpt">{post.excerpt}</p>
              <span className="blog-card-read">Read more →</span>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  )
}