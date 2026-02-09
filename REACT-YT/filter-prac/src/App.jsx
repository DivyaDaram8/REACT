import React, {useState} from 'react'
import Navbar from './Nav/Navbar'
import { data } from './db/data';
import Card from './components/Card';
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
const filteredProducts = search
  ? data.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
  : data;

  return (
    <div>
      <Navbar setSearch={setSearch} />
      <div className="cards-container">
        {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <Card key={item.id} product = {item} />
            ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  )
}

export default App