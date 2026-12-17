import { useEffect, useState } from 'react'
import axios from 'axios'

// Exercise 7.8: generic resource hook. Returns [resources, service] where
// service.create appends the created resource to the state.
export const useResource = (baseUrl) => {
  const [resources, setResources] = useState([])

  useEffect(() => {
    axios.get(baseUrl).then((response) => setResources(response.data))
  }, [baseUrl])

  const create = async (newResource) => {
    const response = await axios.post(baseUrl, newResource)
    setResources(resources.concat(response.data))
    return response.data
  }

  const service = { create }
  return [resources, service]
}

export const useField = (type) => {
  const [value, setValue] = useState('')
  const onChange = (event) => setValue(event.target.value)
  const reset = () => setValue('')
  return { type, value, onChange, reset }
}
