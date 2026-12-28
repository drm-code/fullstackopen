import { useState } from 'react'
import Statistics from './Statistics'

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>give feedback</h1>
      <FeedbackButton text="good" onClick={() => setGood(good + 1)} />
      <FeedbackButton text="neutral" onClick={() => setNeutral(neutral + 1)} />
      <FeedbackButton text="bad" onClick={() => setBad(bad + 1)} />

      <Statistics {...{ good, neutral, bad }} />
    </div>
  )
}

const FeedbackButton = ({ text, onClick }) => (
  <button onClick={onClick}>{text}</button>
)

export default App