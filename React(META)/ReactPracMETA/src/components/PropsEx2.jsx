// PropsEx2.js
import React from 'react';

export default function PropsEx2(props) {
    return (
        <>
            <h1>Props Example 2</h1>
            <ul>
                {props.fruits.map((fruit) => (
                    <li key={fruit.id}>{fruit.fruitName}</li>
                ))}
            </ul>
        </>
    );
}
