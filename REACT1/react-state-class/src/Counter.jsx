import { useState } from "react";

export default function Counter(){
    // let count = 0;
    // function incCount(){
    //     count += 1;
    //     console.log(count);
    // }
    let [count, setCount]= useState(0);
    console.log(`count = ${count}`);

    let incCount= () =>{
        setCount(count+1);
        //if this line is written multiple times,although it wont change that many times we should write call back function like below
        // setCount((currCount) =>{
        //     return currCount + 1;
        // });
        // setCount((currCount) =>{
        //     return currCount + 1;
        // });
        console.log(`new value of count = ${count}`);
    }
    return (
        <div>
            <h3>Count = {count}</h3>
            <button onClick={incCount}>Increase Count</button>
        </div>
    );
}