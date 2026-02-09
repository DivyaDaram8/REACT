import { useState } from "react"

export default function LudoBoard(){
    let [moves, setMoves] = useState({blue: 0, red: 0,yellow:0, green:0 });
    let [arr, SetArr] = useState(["no moves"]);

    let updateBlue = () =>{
        // moves.blue += 1;
        // setMoves((prevMoves) =>{
        //      return ({...prevMoves, blue: prevMoves.blue+1});
        // });
        //arr.push("blue moves");
        SetArr((prevArr) => {return [...prevArr,"blue moves"]});
        console.log(arr);
    };
    let updateYellow = () =>{
        moves.yellow += 1;
        setMoves((prevMoves) =>{
             return ({...prevMoves, yellow: prevMoves.yellow+1});
        });
    };
    let updateRed = () =>{
        moves.red += 1;
        setMoves((prevMoves) =>{
             return ({...prevMoves, red: prevMoves.red+1});
        });
    };
    let updateGreen = () =>{
        moves.green += 1;
        setMoves((prevMoves) =>{
             return ({...prevMoves, green: prevMoves.green+1});
        });
    };
    return (
        <div>
            <p>Game Begins</p>
            <p>{arr}</p>
            <div className="board">
                <p>Blue moves ={moves.blue} </p>
                <button style={{backgroundColor: "blue"}} onClick={updateBlue}>+1</button>
                <p>yellow moves ={moves.yellow} </p>
                <button style={{backgroundColor: "yellow"}} onClick={updateYellow}>+1</button>
                <p>Red moves = {moves.red}</p>
                <button style={{backgroundColor: "red"}} onClick={updateRed}>+1</button>
                <p>Green moves = {moves.green}</p>
                <button style={{backgroundColor: "green"}} onClick={updateGreen}>+1</button>
            </div>
        </div>
    )
}