import React, { useCallback, useEffect, useState } from 'react'
import './App.css'
import ScrollableCard, { items } from './scroll'
import axios from 'axios'

function App():React.ReactNode {
  const [count, setCount] = useState<items[]>(new Array<items>())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadArticles = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const response = await axios('/.netlify/functions/articles')
      if (response.data.status === 200) {
        setCount(response.data.article)
      } else {
        setError('The news feed could not be loaded.')
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      console.error(message)
      setError('The news feed could not be loaded. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadArticles()
  }, [loadArticles])

  if(loading){
    return (
      <main className="feed-state" aria-busy="true" aria-live="polite">
        <div className="loading-card" aria-label="Loading news articles">
          <div className="skeleton skeleton-image" />
          <div className="skeleton skeleton-source" />
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line short" />
        </div>
      </main>
    )
  }

  if(error){
    return (
      <main className="feed-state">
        <div className="error-card" role="alert">
          <h1>Couldn’t load the news</h1>
          <p>{error}</p>
          <button type="button" onClick={() => void loadArticles()}>
            Try again
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="news-feed" aria-label="Latest news">
      {count.map((item, index)=>(
          <ScrollableCard
            key={`${item.url ?? item.title ?? 'article'}-${index}`}
            item={item}
          />
      ))}
    </main>
  )
}

export default App
