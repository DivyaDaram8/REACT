import "./Navbar.css";

function Navbar({setSearch}) {
    const handleChange = (event) =>{
        setSearch(event.target.value);
    }
  return (
    <div className='navbar'>
        <input type="text" className="input"  placeholder='search here' onChange={handleChange}/>
    </div>
  )
}

export default Navbar