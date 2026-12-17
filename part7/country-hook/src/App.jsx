import { useState } from 'react'
import { useCountry, useField } from './hooks'

const Country = ({ country }) => {
  if (!country) return null
  return (
    <div>
      <h2>{country.name.common}</h2>
      <p>capital {country.capital?.[0]}</p>
      <p>population {country.population}</p>
      <img
        src={country.flags.png}
        alt={`flag of ${country.name.common}`}
        width="150"
      />
    </div>
  )
}

const App = () => {
  const nameInput = useField('text')
  const [name, setName] = useState('')
  const { country, found } = useCountry(name)

  const search = (event) => {
    event.preventDefault()
    setName(nameInput.value)
  }

  return (
    <div>
      <form onSubmit={search}>
        <input {...nameInput} /> <button type="submit">find</button>
      </form>
      {!found && name && <p>not found...</p>}
      {found && <Country country={country} />}
    </div>
  )
}

export default App
