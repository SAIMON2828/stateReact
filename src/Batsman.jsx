import { useState } from "react"

export default function Batsman() {

    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] =useState(0);

    const handleSingle = () =>{
        const updateRuns = runs + 1;
        setRuns(updateRuns)
    }
    const handleDouble = ()=>{
        const updateRuns = runs + 2;
        setRuns(updateRuns)
    }
    const handleThree = ()=>{
        const updateRuns = runs + 3;
        setRuns(updateRuns)
    }
    const handleFour = ()=>{
        const updateRuns = runs + 4;
        setRuns(updateRuns)
    }
    const handleSix = ()=>{
        const updateRuns = runs + 6;
        const updateSixes = sixes + 1;
        setRuns(updateRuns)
        setSixes(updateSixes)
    }
    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Sixes: {sixes}</small></p>
            {
                runs >= 50 && <p>You have half century</p>
            }
            <h1>Score:{runs} </h1>
            <div>
                <button onClick={handleSingle}>single</button>
                <button onClick={handleDouble}>double</button>
                <button onClick={handleThree}>three</button>
                <button onClick={handleFour}>four</button>
                <button onClick={handleSix}>six</button>
            </div>

        </div>
    )
}