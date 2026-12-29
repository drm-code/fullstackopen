const Course = ({ course }) => {
  const totalExercises = course.parts.reduce((sum, part) => sum + part.exercises, 0)

  return (
    <div>
      <Header courseName={course.name} />
      <Content parts={course.parts} />
      <Total total={totalExercises} />
    </div>
  )
}

const Header = ({ courseName }) => {
  return (
    <h2>{courseName}</h2>
  )
}

const Content = ({ parts }) => {
  return (
    <ul>
      {parts.map(part => (
        <li key={part.id}>
          {part.name} {part.exercises}
        </li>
      ))}
    </ul>
  )
}

const Total = ({ total }) => {
  return (
    <p><strong>Total of {total} exercises</strong></p>
  )
}

export default Course