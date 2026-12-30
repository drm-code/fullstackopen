import { useEffect, useState } from 'react'
import axios from 'axios'
import Search from './Search'
import AddForm from './AddForm'
import PersonList from './PersonList'

const App = () => {
  const [search, setSearch] = useState('')
  const [newPerson, setNewPerson] = useState({
    name: '',
    number: ''
  })
  const [persons, setPersons] = useState([])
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

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        setPersons(response.data)
      })
  }, [])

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