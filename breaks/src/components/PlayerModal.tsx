interface PlayerModalProps {
  onSelect: (participants: number) => void
  onClose: () => void
  loading: boolean
}

export default function PlayerModal({ onSelect, onClose, loading }: PlayerModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>
        <p className="modal-title">How many people are you?</p>
        <button
          className="modal-btn filled"
          onClick={() => onSelect(1)}
          disabled={loading}
        >
          Only me
        </button>
        <button
          className="modal-btn outlined"
          onClick={() => onSelect(4)}
          disabled={loading}
        >
          More than 1 person
        </button>
      </div>
    </div>
  )
}
