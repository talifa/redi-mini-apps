import { Joke } from '../types'

interface JokeCardProps {
  joke: Joke
  isRevealed: boolean
  isSaved: boolean
  onReveal: () => void
  onSave: () => void
}

export default function JokeCard({ joke, isRevealed, isSaved, onReveal, onSave }: JokeCardProps) {
  return (
    <div className="card">
      <div className="card-body">
        <div className="card-content">
          <span className="category">{joke.type}</span>
          <p className="setup">{joke.setup}</p>
          {isRevealed ? (
            <p className="punchline">{joke.punchline}</p>
          ) : (
            <button className="show-btn" onClick={onReveal}>
              Show
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#595cdd" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          )}
        </div>
        <button className="bookmark-btn" onClick={onSave} title={isSaved ? 'Remove from library' : 'Save to library'}>
          {isSaved ? (
            <svg viewBox="0 0 24 24" width="26" height="26" fill="#111">
              <path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#111" strokeWidth="2">
              <path d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
