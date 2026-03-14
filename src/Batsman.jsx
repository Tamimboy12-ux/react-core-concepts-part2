import { useState } from "react"

export default function Batsman () {
    const [runs, setRuns] = useState(0)
    const [sixes, setSixes] = useState(0);
    const [four, setFour] = useState(0);

    const handleSingle = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }

    const handleSix = () => {
        const updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setRuns(updatedRuns);
        setSixes(updatedSixes);
    }

    const handleFour = () => {
        const updatedRuns = runs + 4;
        const updatedFour = four + 1;
        setRuns(updatedRuns);
        setFour(updatedFour);
    }

    return (
        <div>
            <h3>Player: Bangladeshi Batsman</h3>
            <p><small>Six: {sixes}</small></p>
            <p><small>Four: {four}</small></p>
            {
                runs > 50 && <p>Your Score: 50</p>
            }

            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}