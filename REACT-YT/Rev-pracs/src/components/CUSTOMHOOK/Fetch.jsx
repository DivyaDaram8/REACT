import React, { use, useEffect, useState } from 'react'

function Fetch({url}) {
    const [data, setData] = useState([]);
    //   useEffect(() =>{
    //     fetch(url)
    //     .then((res) => res.json())
    //     .then((data) => setData(res))
    //      .catch((error) => console.error("Error fetching data"))
    // },[url]);

    useEffect(() =>{
        const fetchData = async () =>{
            try{
                const response = await fetch(url);
                const res = await response.json();
                setData(res);
            }
            catch{
                throw new Error('invalid url');
            }
        };
        fetchData();
    },[url])
    return(
        <div>
            <h2>Fetched Titles</h2>
      {data.length > 0 
        ? 
            (
                data.map((item) => (
                <div key={item.id}>
                    <h3>{item.title}</h3> {/* Display only the title */}
                </div>
                ))
            )
        : 
            (
                <p>No data available</p>
            )}
        </div>
    )
}

export default Fetch;