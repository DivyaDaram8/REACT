import React from 'react'
import Fetch from './Fetch';

function Ex1() {
    const url = "https://jsonplaceholder.typicode.com/posts"
  return (
    <div>
        <h1>Fetching Data using custom hook</h1>
        <Fetch url = {url} />
    </div>
  )
}

export default Ex1;