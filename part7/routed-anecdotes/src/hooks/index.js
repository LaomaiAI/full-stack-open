import { useState } from 'react'

// Exercises 7.4-7.6: useField with a reset function. Callers destructure
// `reset` out before spreading the rest onto an <input>, so no invalid
// `reset` attribute reaches the DOM (7.6).
export const useField = (type) => {
  const [value, setValue] = useState('')
  const onChange = (event) => setValue(event.target.value)
  const reset = () => setValue('')
  return { type, value, onChange, reset }
}
