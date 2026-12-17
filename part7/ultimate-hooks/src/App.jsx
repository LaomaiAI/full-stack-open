import { useResource, useField } from './hooks'

const App = () => {
  const [notes, noteService] = useResource('http://localhost:3005/notes')
  const [persons, personService] = useResource('http://localhost:3005/persons')

  const noteContent = useField('text')
  const personName = useField('text')
  const personNumber = useField('text')

  const handleNoteSubmit = async (event) => {
    event.preventDefault()
    await noteService.create({ content: noteContent.value })
    noteContent.reset()
  }

  const handlePersonSubmit = async (event) => {
    event.preventDefault()
    await personService.create({
      name: personName.value,
      number: personNumber.value,
    })
    personName.reset()
    personNumber.reset()
  }

  const { reset: _noteReset, ...noteInput } = noteContent
  const { reset: _nameReset, ...nameInput } = personName
  const { reset: _numberReset, ...numberInput } = personNumber

  return (
    <div>
      <h2>notes</h2>
      <form onSubmit={handleNoteSubmit}>
        <input {...noteInput} />
        <button type="submit">create</button>
      </form>
      {notes.map((n) => (
        <p key={n.id}>{n.content}</p>
      ))}

      <h2>persons</h2>
      <form onSubmit={handlePersonSubmit}>
        name <input {...nameInput} /> <br />
        number <input {...numberInput} />
        <button type="submit">create</button>
      </form>
      {persons.map((n) => (
        <p key={n.id}>
          {n.name} {n.number}
        </p>
      ))}
    </div>
  )
}

export default App
