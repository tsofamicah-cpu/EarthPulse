'use client'

import { useState } from 'react'
import { Challenges } from '@/components/earthpulse/challenges'
import { QuizModal } from '@/components/earthpulse/quiz-modal'

export default function ChallengesPage() {
  const [quizOpen, setQuizOpen] = useState(false)
  const [quizPick, setQuizPick] = useState<number | null>(null)

  const openQuiz = () => {
    setQuizPick(null)
    setQuizOpen(true)
  }
  const closeQuiz = () => {
    setQuizOpen(false)
    setQuizPick(null)
  }

  return (
    <>
      <Challenges onOpenQuiz={openQuiz} />
      <QuizModal open={quizOpen} onClose={closeQuiz} picked={quizPick} onPick={setQuizPick} />
    </>
  )
}
