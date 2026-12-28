const Statistics = ({ good, neutral, bad }) => {
    const all = good + neutral + bad
    const average = (good - bad) / all || 0
    const positive = (good / all) * 100 || 0
    const hasFeedback = all > 0

    return (
        <div>
            <h2>statistics</h2>

            {hasFeedback ? (
                <table>
                    <tbody>
                        <StatisticLine text="good" value={good} />
                        <StatisticLine text="neutral" value={neutral} />
                        <StatisticLine text="bad" value={bad} />
                        <StatisticLine text="all" value={all} />
                        <StatisticLine text="average" value={average} />
                        <StatisticLine text="positive" value={`${positive}%`} />
                    </tbody>
                </table>
            ) : (
                <p>No feedback given</p>
            )}
        </div>
    )
}

const StatisticLine = ({ text, value }) => (
    <tr>
        <td>{text}</td>
        <td>{value}</td>
    </tr>
)

export default Statistics