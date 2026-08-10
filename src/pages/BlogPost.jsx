import { motion } from 'framer-motion'
import { Link, useParams, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import blogPosts from '../data/blogPosts'
import './BlogPost.css'

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  return (
    <motion.div
      className="post-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Navbar />

      <article className="post-content">
        <Link to="/blog" className="post-back">
          ← Back to Blog
        </Link>

        <div className="post-meta">
          <span className="post-tag">{post.tag}</span>
          <span className="post-date">{post.date}</span>
        </div>

        <h1 className="post-title">{post.title}</h1>

        <div className="post-body">
          {post.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </article>
    </motion.div>
  )
}