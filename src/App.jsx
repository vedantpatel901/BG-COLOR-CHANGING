import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("black")

  return (
    <>
      <div className='w-full h-screen duration-200 tex
      '
        style={{ backgroundColor: color }}>

        <div className='flex flex-wrap justify-center fixed top-10 inset-x-0 px-1 text-black ' >
          <div className='flex flex-wrap justify-center fixed bg-amber-400 px-2 py-3 gap-3.5 border-3 rounded-4xl '>
            <button  onClick={()=>{setColor("lightcoral")}} className='outline-none px-10 py-2 rounded-2xl shadow-blue-400
        'style={{ backgroundColor: "lightcoral" }}>red</button>
            <button onClick={() => { setColor("green") }} className='outline-none px-10 py-2 rounded-2xl shadow-blue-400
        'style={{ backgroundColor: "green" }}>green</button>
            <button onClick={() => { setColor("blue") }} className='outline-none px-10 py-2 rounded-2xl shadow-blue-400
        'style={{ backgroundColor: "blue" }}>blue</button>
            <button onClick={() => { setColor("white") }} className='outline-none px-10 py-2 rounded-2xl shadow-blue-400
        'style={{ backgroundColor: "white" }}>white</button>
            <button onClick={() => { setColor("brown") }} className='outline-none px-10 py-2 rounded-2xl shadow-blue-400
        'style={{ backgroundColor: "brown" }}>brown</button>
          </div>

        </div>
      </div>



    </>
  )
}

export default App
