import React from "react";
import './TextArea.css';
import { useState} from "react";
export default function TextArea(props){
    const handleClick=()=>{
        let newText=text.toUpperCase()
        setText(newText)
        props.showAlert("Text changed to UpperCase","success")
    }
    const handleClick2=()=>{
        let newText2=text.toLocaleLowerCase()
        setText(newText2)
        props.showAlert("Text changed to LowerCase","success")
    }
    const handleClear=()=>{
        setText("")
        props.showAlert("Text is cleared","success")
    }
    const handleonChange=(event)=>{
        setText(event.target.value)
    }
    const[text,setText]=useState("")
    return(
        <>
        <div className="container-text">
            <h1 className={`text-${props.theme==="white"?"black":"white"}`}>{props.heading}</h1>
            <textarea style={{backgroundColor:props.theme==="white"?"white":"white",color:props.theme==="white"?"black":"black"}}name="feedback" id="one" rows={8} value={text} onChange={handleonChange} placeholder="Enter sometext"/>
            <div className="btncontainer">
                <button className="btn" onClick={handleClick} style={{backgroundColor:`${props.theme==="white"?"#0d6efd":`${props.theme}`}`, color:"white"}}>Convert to uppercase</button>
                <button className="btn" onClick={handleClick2} style={{backgroundColor:`${props.theme==="white"?"#0d6efd":`${props.theme}`}`,color:"white"}}>Conveert to lowercase</button>
                <button className="btn" onClick={handleClear} style={{backgroundColor:`${props.theme==="white"?"#0d6efd":`${props.theme}`}`,color:"white"}}>Clear text</button>
            </div> 
        </div>
        <div className={`container text-${props.theme==="white"?"black":"white"}`}>
            <h1>Text Summary</h1>
            <p>{(text.trim()===""?0:text.trim().split(/\s+/).length)} words and {text.length} characters</p>
            <p>Minutes to read: {((text.split(" ")).length)*0.008}</p>
            <h2>Preview</h2>
            <p>{text===""?"Enter some text to preview....":text}</p>   
        </div>
        </>
    )
}