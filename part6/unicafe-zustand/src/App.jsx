import { useFeedbackStore } from './store'

const StatisticLine = ({ text, value }) => (
  <tr><td>{text}</td><td>{value}</td></tr>
)

const Statistics = () => {
  const good = useFeedbackStore((state) => state.good)
  const ok = useFeedbackStore((state) => state.ok)
  const bad = useFeedbackStore((state) => state.bad)
  const all = good + ok + bad
  if (all === 0) return <p>No feedback given</p>
  return (
    <table><tbody>
      <StatisticLine text="good" value={good} />
      <StatisticLine text="ok" value={ok} />
      <StatisticLine text="bad" value={bad} />
      <StatisticLine text="all" value={all} />
      <StatisticLine text="average" value={(good - bad) / all} />
      <StatisticLine text="positive" value={`${(good / all) * 100} %`} />
    </tbody></table>
  )
}

const App = () => {
  const incrementGood = useFeedbackStore((state) => state.incrementGood)
  const incrementOk = useFeedbackStore((state) => state.incrementOk)
  const incrementBad = useFeedbackStore((state) => state.incrementBad)
  const resetFeedback = useFeedbackStore((state) => state.resetFeedback)
  return (
    <div>
      <h1>give feedback</h1>
      <button onClick={incrementGood}>good</button>
      <button onClick={incrementOk}>ok</button>
      <button onClick={incrementBad}>bad</button>
      <button onClick={resetFeedback}>reset stats</button>
      <h1>statistics</h1>
      <Statistics />
    </div>
  )
}
export default App
