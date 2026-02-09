import React from 'react';
import '../App.css';

export default function Example(){
    function handleClick(){
        let randNum = Math.floor(Math.random() * 3) + 1;
        let guess = prompt("Guess a number between 1 and 3:");
        if (guess == randNum){
            alert("You guessed it right!");
        }else{
            alert("Wrong guess! The number was " + randNum);
        }
    }
    return <button className="button1" onClick={handleClick}>Guess the num between 1-3</button>
}