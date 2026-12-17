import { useFilterStore } from '../stores/filterStore'

const Filter = () => {
  const setFilter = useFilterStore((state) => state.setFilter)
  return (
    <div>filter <input onChange={(e) => setFilter(e.target.value)} /></div>
  )
}
export default Filter
