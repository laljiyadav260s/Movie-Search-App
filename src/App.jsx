import React, { useState } from 'react'
import "./App.css";

const App = () => {
  const[search,setSearch]=useState("");
  const[result,setResult]=useState(null);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(false);

async function searchMovie(e){
  e.preventDefault();
  let url = `https://www.omdbapi.com/?apikey=${"bc4d0372"}&s=${encodeURIComponent(search)}`;
  try{
    const res=await fetch(url);
    if(!res.ok) throw new Error("movie not found");
    const data=await res.json();
    setResult(data);


  }catch(err){setError(err.message)

  }finally{setLoading(true)}


}

  return (<>
  <div className='container'>
  <h1>Movie Search App</h1>
  </div>
  <form onSubmit={searchMovie}>
<input type="search"   value={search} 
onChange={(e)=>setSearch(e.target.value)}/>
<button  type='submit'>search</button>

  </form>
<div className='moive-List'>
{result && (result.Search.map((val)=>(
  <div className='movie'>
    <img src={val.Poster} alt=""/>
<h3>{val.Title}</h3>


  </div>)
))}


</div>
  
  
  </>

  )
}

export default App