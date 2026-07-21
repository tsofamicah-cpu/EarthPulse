const challenges = [
  { icon: 'ci-emerald', emoji: '🌍', title: 'Carbon Footprint Quiz', desc: 'How many trees offset your emissions?', pts: '+50', ptsCls: 'pts-green', quiz: true, delay: '' },
  { icon: 'ci-ocean', emoji: '🚰', title: 'Water Audit Challenge', desc: 'Track your water use for 7 days', pts: '+120', ptsCls: 'pts-blue', quiz: false, delay: 'reveal-delay-1' },
  { icon: 'ci-sunset', emoji: '🌱', title: 'Plant a Tree, Log It', desc: 'Plant a native tree and upload proof', pts: '+200', ptsCls: 'pts-green', quiz: false, delay: 'reveal-delay-2' },
  { icon: 'ci-coral', emoji: '♻️', title: 'Zero Waste Week', desc: '7 days without single-use plastics', pts: '+180', ptsCls: 'pts-blue', quiz: false, delay: 'reveal-delay-3' },
  { icon: 'ci-purple', emoji: '📖', title: 'Teach Someone', desc: 'Share a climate lesson with 3 people', pts: '+100', ptsCls: 'pts-green', quiz: false, delay: '' },
]

const leaderboard = [
  { pos: 1, top: true, avatar: 'avatar-green', initials: 'AO', user: 'Amara Osei', pts: '4,280' },
  { pos: 2, top: true, avatar: 'avatar-blue', initials: 'KL', user: 'Kim Lee', pts: '3,910' },
  { pos: 3, top: true, avatar: 'avatar-warm', initials: 'MS', user: 'Maria Santos', pts: '3,650' },
  { pos: 4, top: false, avatar: 'avatar-green', initials: 'JN', user: 'James Njoroge', pts: '3,420' },
  { pos: 5, top: false, avatar: 'avatar-blue', initials: 'PV', user: 'Priya Verma', pts: '3,180' },
  { pos: 6, top: false, avatar: 'avatar-warm', initials: 'DM', user: 'David Mukuria', pts: '2,940' },
  { pos: 7, top: false, avatar: 'avatar-green', initials: 'SH', user: 'Sara Hernandez', pts: '2,710' },
]

export function Challenges({ onOpenQuiz }: { onOpenQuiz: () => void }) {
  return (
    <section className="challenges-section" id="challenges">
      <div className="container">
        <div className="sec-header reveal">
          <div className="sec-label coral">Eco Challenges</div>
          <h2 className="sec-title">Learn by doing</h2>
          <p className="sec-desc">Complete challenges, earn points, climb the global leaderboard.</p>
        </div>
        <div className="challenges-layout">
          <div className="challenge-list">
            {challenges.map((c) => (
              <div
                className={`challenge-item reveal ${c.delay}`}
                key={c.title}
                onClick={c.quiz ? onOpenQuiz : undefined}
                role={c.quiz ? 'button' : undefined}
                tabIndex={c.quiz ? 0 : undefined}
                onKeyDown={
                  c.quiz
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          onOpenQuiz()
                        }
                      }
                    : undefined
                }
              >
                <div className={`challenge-icon ${c.icon}`} aria-hidden="true">
                  {c.emoji}
                </div>
                <div className="challenge-text">
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
                <span className={`challenge-pts ${c.ptsCls}`}>{c.pts}</span>
              </div>
            ))}
          </div>
          <div className="leaderboard-panel reveal">
            <h3 className="lb-header">🏆 Global Leaderboard</h3>
            {leaderboard.map((r) => (
              <div className="lb-row" key={r.pos}>
                <span className={`lb-pos${r.top ? ' top' : ''}`}>{r.pos}</span>
                <div className={`avatar ${r.avatar}`} style={{ width: 30, height: 30, fontSize: '0.6rem' }}>
                  {r.initials}
                </div>
                <span className="lb-user">{r.user}</span>
                <span className="lb-pts">{r.pts}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
