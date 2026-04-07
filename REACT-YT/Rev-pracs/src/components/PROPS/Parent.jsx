import React from 'react'
import P_InputComp from './P_InputComp';
import P_DisplayComp from './P_DisplayComp';
import {useState} from 'react'

function Parent() {
    const [name, setName] = useState("");
  return (
    <div>
        <h1>Syncing Input between Child components</h1>
        <P_InputComp name = {name} setName = {setName}/> 
        <P_DisplayComp name = {name} />
    </div>
  )
}

export default Parent;