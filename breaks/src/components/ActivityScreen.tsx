import { useEffect, useRef, useState } from 'react'
import type { Activity } from '../App'

const TOTAL = 60

const TYPE_EMOJI: Record<string, string> = {
  recreational: '🎯',
  education: '📚',
  social: '👥',
  diy: '🔨',
  charity: '💛',
  cooking: '🍳',
  relaxation: '🧘',
  music: '🎵',
  busywork: '📋',
}

interface ActivityScreenProps {
  activity: Activity | null
  loading: boolean
  onNewActivity: () => void
  onTimerDone: () => void
}

export default function ActivityScreen({
  activity,
  loading,
  onNewActivity,
  onTimerDone,
}: ActivityScreenProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(TOTAL)
  const [timerRunning, setTimerRunning] = useState<boolean>(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (activity && !loading) {
      setSecondsLeft(TOTAL)
      setTimerRunning(true)
    }
  }, [activity, loading])

  useEffect(() => {
    if (!timerRunning) return
    intervalRef.current = setInterval(() => {
      setSecondsLeft(s => {
        if (s <= 1) {
          clearInterval(intervalRef.current ?? undefined)
          setTimerRunning(false)
          onTimerDone()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current ?? undefined)
  }, [timerRunning, onTimerDone])

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')
  const progress = ((TOTAL - secondsLeft) / TOTAL) * 100

  const emoji = activity ? (TYPE_EMOJI[activity.type] ?? '✨') : '✨'

  return (
    <div className="screen activity-screen">
      <div className="activity-card">
        <div className="activity-accent" />
        {loading ? (
          <p className="loading-text">Finding activity...</p>
        ) : activity ? (
          <>
            <p className="activity-subtitle">Activity of the day</p>
            <h1 className="activity-title">{activity.activity}</h1>
            <div className="activity-emoji">{emoji}</div>

            <div className="timer-block">
              <div className="timer-bar-wrap">
                <div className="timer-bar" style={{ width: `${progress}%` }} />
              </div>
              <p className="timer-text">{mins}:{secs}</p>
            </div>

            <div className="activity-meta">
              {activity.type && <span className="tag">{activity.type}</span>}
              {activity.participants && (
                <span className="tag">👤 {activity.participants}</span>
              )}
              {activity.price !== undefined && (
                <span className="tag">
                  {activity.price === 0 ? 'Free' : `Cost: ${activity.price}`}
                </span>
              )}
            </div>
          </>
        ) : (
          <p className="loading-text">No activity found. Try again!</p>
        )}

        <button className="outline-btn" onClick={onNewActivity} disabled={loading}>
          Show another activity
        </button>
      </div>
    </div>
  )
}
