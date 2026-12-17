import { useEffect, useState } from 'react'
import axios from 'axios'

// Exercise 7.7: fetch a country by name with a custom hook.
// Uses the University of Helsinki studies API (same data source as part 2).
export const useCountry = (name) => {
  const [country, setCountry] = useState(null)
  const [found, setFound] = useState(true)

  useEffect(() => {
    if (!name) {
      setCountry(null)
      setFound(true)
      return
    }
    let cancelled = false
    axios
      .get(`https://studies.cs.helsinki.fi/restcountries/api/name/${name}`)
      .then((response) => {
        if (cancelled) return
        setCountry(response.data)
        setFound(true)
      })
      .catch(() => {
        if (cancelled) return
        setCountry(null)
        setFound(false)
      })
    return () => {
      cancelled = true
    }
  }, [name])

  return { country, found }
}

export const useField = (type) => {
  const [value, setValue] = useState('')
  const onChange = (event) => setValue(event.target.value)
  return { type, value, onChange }
}
