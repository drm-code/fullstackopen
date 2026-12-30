import { useState } from 'react'
import Search from './Search'
import AddForm from './AddForm'
import PersonList from './PersonList'

const App = () => {
  const [search, setSearch] = useState('')
  const [newPerson, setNewPerson] = useState({
    name: '',
    number: ''
  })
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
  const filteredPersons = persons.filter(person => person.name.toLowerCase().includes(search.toLowerCase()))

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = persons.find(person => person.name.toLowerCase() === newPerson.name.toLowerCase())
    
    if (found) {
      alert(`${newPerson.name} is already added to phonebook`)
      return
    }
    
    const personsCopy = [...persons]

    personsCopy.push({ name: newPerson.name, number: newPerson.number || '-', id: persons.length + 1 })
    setPersons(personsCopy)
    setNewPerson({
      name: '',
      number: ''
    })
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Search search={search} setSearch={setSearch} />
      <AddForm newPerson={newPerson} setNewPerson={setNewPerson} handleSubmit={handleSubmit} />
      <PersonList persons={filteredPersons} />
    </div>
  )
}

export default App