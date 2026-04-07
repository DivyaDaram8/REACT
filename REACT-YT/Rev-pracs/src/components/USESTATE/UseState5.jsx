import React, { useState } from 'react'

function UseState5() {
    const [formData, setFormData] = useState({email: '', password: ''});

    const handleSubmit = (e) =>{
        e.preventDefault()
        console.log(formData)
        // setFormData({ email: '', password: '' });
    }
    
  return (
    <div>
        <h1>Example of single object</h1>
        <h3>Email: {formData.email}</h3>
        <h4>Password: {formData.password}</h4>
        <form onSubmit={handleSubmit}>
            <label>Email</label>
            <input type="text" value={formData.email}  placeholder='Enter Email' onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <label>Password</label>
            <input type="text" value={formData.password} placeholder='Enter Password' onChange={(e) => setFormData({...formData, password:e.target.value})}/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default UseState5;