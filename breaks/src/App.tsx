import { useState } from 'react'
import StartScreen from './components/StartScreen'
import PlayerModal from './components/PlayerModal'
import ActivityScreen from './components/ActivityScreen'
import WellDoneScreen from './components/WellDoneScreen'
import './App.css'

export interface Activity {
  activity: string
  type: string
  participants: number
  price: number
  availability: number
  accessibility: string
  duration: string
  kidFriendly: boolean
  link: string
  key: string
}

type Screen = 'start' | 'activity' | 'welldone'

export default function App() {
  const [screen, setScreen] = useState<Screen>('start')
  const [showPlayerModal, setShowPlayerModal] = useState<boolean>(false)
  const [activity, setActivity] = useState<Activity | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const fetchActivity = async (participants: number): Promise<void> => {
    setLoading(true)
    try {
      const res = await fetch(
        `/api/filter?type=recreational&participants=${participants}`
      )
      const data: unknown = await res.json()
      const list = Array.isArray(data) ? (data as Activity[]) : []
      const picked = list[Math.floor(Math.random() * list.length)]
      setActivity(picked ?? null)
      setScreen('activity')
    } catch {
      setActivity(null)
      setScreen('activity')
    } finally {
      setLoading(false)
      setShowPlayerModal(false)
    }
  }

  const handleStartBreak = (): void => setShowPlayerModal(true)

  const handlePlayerSelect = (participants: number): void => {
    void fetchActivity(participants)
  }

  const handleNewActivity = (): void => {
    if (!activity) return
    void fetchActivity(activity.participants ?? 1)
  }

  const handleTimerDone = (): void => setScreen('welldone')

  const handleContinue = (): void => {
    setScreen('start')
    setActivity(null)
  }

  return (
    <div className="app">
      {screen === 'start' && (
        <StartScreen onStart={handleStartBreak} />
      )}

      {screen === 'activity' && (
        <ActivityScreen
          activity={activity}
          loading={loading}
          onNewActivity={handleNewActivity}
          onTimerDone={handleTimerDone}
        />
      )}

      {screen === 'welldone' && (
        <WellDoneScreen onContinue={handleContinue} />
      )}

      {showPlayerModal && (
        <PlayerModal
          onSelect={handlePlayerSelect}
          onClose={() => setShowPlayerModal(false)}
          loading={loading}
        />
      )}
    </div>
  )
}
