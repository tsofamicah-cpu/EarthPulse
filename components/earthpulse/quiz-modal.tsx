'use client'

const answers = [
  { label: 'A) 10 trees', correct: false },
  { label: 'B) 50 trees', correct: false },
  { label: 'C) 185 trees', correct: true },
  { label: 'D) 500 trees', correct: false },
]

type QuizModalProps = {
  open: boolean
  onClose: () => void
  picked: number | null
  onPick: (index: number) => void
}

export function QuizModal({ open, onClose, picked, onPick }: QuizModalProps) {
  const answered = picked !== null
  const isCorrect = answered && answers[picked].correct

  return (
    <div
      className={`quiz-backdrop${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Carbon Footprint Quiz"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="quiz-box" style={{ position: 'relative' }}>
        <button className="quiz-x" onClick={onClose} aria-label="Close quiz">
          ✕
        </button>
        <h3>🌍 Carbon Footprint Quiz</h3>
        <p className="quiz-question">
          The average person produces about 4 tonnes of CO₂ per year. How many trees would you need to plant annually
          to offset that?
        </p>
        <div className="quiz-answers">
          {answers.map((a, i) => {
            let cls = 'quiz-ans'
            if (answered) {
              if (i === picked) cls += a.correct ? ' right' : ' wrong'
              else if (!isCorrect && a.correct) cls += ' right'
            }
            return (
              <button key={a.label} className={cls} disabled={answered} onClick={() => onPick(i)}>
                {a.label}
              </button>
            )
          })}
        </div>
        <div className={`quiz-feedback${answered ? ' show ' + (isCorrect ? 'win' : 'lose') : ''}`}>
          {answered &&
            (isCorrect
              ? '✓ Correct! A mature tree absorbs ~22kg CO₂/year. 4,000kg ÷ 22kg ≈ 185 trees. +50 points!'
              : '✗ The answer is 185 trees. A mature tree absorbs ~22kg CO₂/year, so 4,000kg ÷ 22 ≈ 185.')}
        </div>
      </div>
    </div>
  )
}
