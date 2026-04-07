import React, { useEffect, useState } from 'react'

function AutoInc() {
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    useEffect(() =>{
        let interval;
        if(isRunning){
            interval = setInterval(() =>{
                setCount(prevCount => prevCount + 1);
            },1000)
        }
        return () => clearInterval(interval);
    }, [isRunning]) 
    const handlePauseResume = () =>{
        setIsRunning(prev => !prev);
    }
    const handleReset = () =>{
        setIsRunning(false);
        setCount(0);
    }
    const handleStart = () =>{
        setIsRunning(true);
    }
  return (
    <div>
        <h1>Timer : {count}</h1>
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePauseResume}>{isRunning ? "Pause" : "Resume" }</button>
        <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default AutoInc;






////My Experiment

// import React, { useEffect, useState } from 'react'

// function AutoInc() {
//     const [count, setCount] = useState(0);
//     const [isStop, setStop] = useState(false);
//     const [isReset, setReset] = useState(false);
//     const [isStart, setStart] = useState(false);
//     useEffect(() =>{
//         if(isStart){
            
//         }
//         if(isReset){
//             return setCount(0);
//         }
//         if(isStop) return;
//         const interval = setInterval(() =>{
//             setCount(prevCount => prevCount + 1);
//         },1000)

//         return () => clearInterval(interval);
//     }, [isStop, isReset, isStart]) 
//     const handleStop = () =>{
//         setStop(!isStop);
//     }
//     const handleReset = () =>{
//         setReset(!isReset);
//     }
//     const handleStart = () =>{
//         setStart(true);
//     }
//   return (
//     <div>
//         <h1>Timer : {count}</h1>
//         <button onClick={handleStart}>Start</button>
//         <button onClick={handleStop}>Pause/Resume</button>
//         <button onClick={handleReset}>Reset</button>
//     </div>
//   )
// }

// export default AutoInc