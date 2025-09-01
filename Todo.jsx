import React, { useState } from 'react'

const Abc = () => {

  const [input, setInput] = useState("")
  const [movie, setMovies] = useState([])

  const addClick = () =>{
    if (input.trim() !== "") {
      setMovies([...movie, input.trim()])
      setInput("")
    }
  }

  const handelDelete = (index) =>{
    setMovies(movie.filter((m, i)=> i !== index))
  }

  return (
    <>
    <div style={{background : "linear-gradient(#e66465, #9198e5)", minHeight:"100vh"}}>
      <br /><br />
      <h1 className='text-white fw-bold text-center'>Movie Watchlist</h1>

      <div className='container d-flex justify-content-center'>
        <div className='bg-white p-3 mt-3 w-100' style={{maxWidth: "500px"}}>
          <div className='d-flex gap-3'>
            <input type="text" placeholder='ADD MOVIE . . .' className='p-2 flex-grow-1 rounded text-uppercase' value={input} onChange={(e)=>{setInput(e.target.value)}}/>
            <button className='btn btn-primary' onClick={addClick}>Add</button>
          </div>
          <p className='mt-4'>Total Movie : {movie.length}</p>

          {
            movie.length === 0 ? (
              <p className='text-center'>Your watchlist is empty.</p>
            ):(
              <ul className='list-unstyled'>
                {movie.map((movie, index)=>(
                  <li key={index} className='border p-2 mt-2 rounded d-flex justify-content-between align-items-center text-uppercase'>{movie}
                  <button className='btn btn-danger' onClick={() => handelDelete(index)}>Delete</button>
                  </li>
                ))}
              </ul>
            )
          }
        </div>
      </div>

    </div>
    </>
  )
}

export default Abc

