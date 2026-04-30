import { useState, useEffect } from 'react'
import JokeCard from './components/JokeCard'
import { Joke } from './types'
import './App.css'

export default function App() {
  const [tab, setTab] = useState<'new' | 'library'>('new')
  const [jokes, setJokes] = useState<Joke[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [revealed, setRevealed] = useState<Set<number>>(new Set())
  const [saved, setSaved] = useState<Joke[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('savedJokes') || '[]') as Joke[]
    } catch {
      return []
    }
  })

  const fetchJokes = async () => {
    setLoading(true)
    setRevealed(new Set())
    try {
      const res = await fetch('https://official-joke-api.appspot.com/random_ten')
      const data: Joke[] = await res.json()
      setJokes(data)
    } catch {
      setJokes([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJokes()
  }, [])

  useEffect(() => {
    localStorage.setItem('savedJokes', JSON.stringify(saved))
  }, [saved])

  const toggleReveal = (id: number) => {
    setRevealed(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleSave = (joke: Joke) => {
    setSaved(prev =>
      prev.find(j => j.id === joke.id)
        ? prev.filter(j => j.id !== joke.id)
        : [...prev, joke]
    )
  }

  const displayJokes = tab === 'new' ? jokes : saved

  return (
    <div className="app">
      <div className="container">
        <div className="tabs">
          <button
            className={`tab ${tab === 'new' ? 'active' : ''}`}
            onClick={() => setTab('new')}
          >
            New Jokes
          </button>
          <button
            className={`tab ${tab === 'library' ? 'active' : ''}`}
            onClick={() => setTab('library')}
          >
            Library
          </button>
        </div>

        <div className="jokes-list">
          {loading && <p className="empty">Loading jokes...</p>}
          {!loading && displayJokes.length === 0 && (
            <p className="empty">
              {tab === 'library' ? 'No saved jokes yet.' : 'No jokes loaded.'}
            </p>
          )}
          {!loading && displayJokes.map(joke => (
            <JokeCard
              key={joke.id}
              joke={joke}
              isRevealed={tab === 'library' || revealed.has(joke.id)}
              isSaved={!!saved.find(j => j.id === joke.id)}
              onReveal={() => toggleReveal(joke.id)}
              onSave={() => toggleSave(joke)}
            />
          ))}
        </div>

        {tab === 'new' && (
          <button className="refresh-btn" onClick={fetchJokes} disabled={loading}>
            <svg viewBox="0 0 24 24" fill="white" width="26" height="26">
              <path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
