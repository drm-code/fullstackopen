const AddForm = ({ newPerson, setNewPerson, handleSubmit }) => {
    const setPersonKey = (value, key) => {
        setNewPerson(prev => ({
            ...prev, 
            [key]: value
        }))
    }

    return (
        <>
            <h2>Add new</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    name: <input value={newPerson.name} onChange={event => setPersonKey(event.target.value, 'name')} />
                </div>
                <div>
                    number: <input value={newPerson.number} onChange={event => setPersonKey(event.target.value, 'number')} />
                </div>
                <div>
                    <button type="submit">add</button>
                </div>
            </form>
        </>
    )
}

export default AddForm