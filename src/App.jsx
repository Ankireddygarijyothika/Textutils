import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import About from './components/About'
import Navbar from './components/Navbar'
import PropTypes  from 'prop-types'
import TextArea from './components/TextArea'
import Alert from './components/Alert'
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom"

function App(){
  const[mode,setMode]=useState("light")
  const[alert,setAlert]=useState(null)
  const[theme,setTheme]=useState("white")

  const enableRed=()=>{
    if(theme==="red"){
      setTheme("white")
      document.body.style.backgroundColor="white"
    }
    else{
      setTheme("red")
      document.body.style.backgroundColor="#530b0b"
    }
  }

  const enableGreen=()=>{
      if(theme==="green"){
      setTheme("white")
      document.body.style.backgroundColor="white"
    }
    else{
      setTheme("green")
      document.body.style.backgroundColor="#065530"
    }
    }

  const enableBlue=()=>{
      if(theme==="blue"){
      setTheme("white")
      document.body.style.backgroundColor="white"
    }
    else{
      setTheme("blue")
      document.body.style.backgroundColor="#081960"
    }
  }

  const showAlert=(message,type)=>{
        setAlert({
          msg:message,
          type:type
        })
        setTimeout(()=>{
          setAlert(null)
        },2000)
  }
  return(
    <BrowserRouter>
      <Navbar name={"TextUtill"} theme={theme} mode={mode} enableBlue={enableBlue} enableRed={enableRed} enableGreen={enableGreen}/>
      <Alert alert={alert}/>
      <div className="container">
          <Routes>
            <Route path="/" element={<TextArea heading="Enter your text to analyze" mode={mode} theme={theme} showAlert={showAlert}/>}/>
            <Route path="/about" element={<About theme={theme}/>}/>
          </Routes>
      </div>
    </BrowserRouter> 
  )
}

export default App
