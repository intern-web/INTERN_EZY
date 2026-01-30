import React from 'react'
import Weather from "./component/Weather"
import Advice from "./component/Advice"
import "./App.css"

const App = () => {
  return (
    <div className='Container'>
      <h1 className='App-title'>🌍 Weather & Advice</h1>
      <Weather/>
      <Advice/>
    </div>
  )
}

export default App