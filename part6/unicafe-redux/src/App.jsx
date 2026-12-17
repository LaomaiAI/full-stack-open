import { useDispatch, useSelector } from 'react-redux'
import { incrementGood, incrementOk, incrementBad, resetFeedback } from './reducers/feedbackReducer'

const StatisticLine = ({ text, value }) => (
  <tr><td>{text}</td><td>{value}</td></tr>
)

const Statistics = () => {
  const { good, ok, bad } = useSelector(state => state.feedback)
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
  const dispatch = useDispatch()
  return (
    <div>
      <h1>give feedback</h1>
      <button onClick={() => dispatch(incrementGood())}>good</button>
      <button onClick={() => dispatch(incrementOk())}>ok</button>
      <button onClick={() => dispatch(incrementBad())}>bad</button>
      <button onClick={() => dispatch(resetFeedback())}>reset stats</button>
      <h1>statistics</h1>
      <Statistics />
    </div>
  )
}
export default App
