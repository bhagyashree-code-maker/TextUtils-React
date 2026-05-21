import React,{useState} from 'react'

export default function TextForm(props) {
  const handleUpClick = () =>{
    console.log("Uppercase was clicked"+ text);
    let newText = text.toUpperCase();
    setText(newText)
  }
   const handleLoClick = () =>{
    console.log("Lowercase was clicked"+ text);
    let newText = text.toLowerCase();
    setText(newText)
  }
  const handleItalicClick = () =>{
    // console.log("Italic was clicked"+ text);
   let newText = `<i>${text}</i>`;
    setText(newText);
  }

  const handleOnChange = (event) =>{
    console.log("on Change");
    setText(event.target.value);
  }
  const[text,setText] = useState('');
  
  // setText("new text");
  return (
    <>
  <div className="container"style={{backgroundColor:props.mode ==='dark'? 'white':'#0f6cb8'}}>
    <div className="mb-3">
     <h1>{props.heading}</h1>
      <label htmlFor="myBox" className="form-label">
        Example textarea
      </label>

      <textarea
        className="form-control"
        value={text}
        onChange ={handleOnChange}
        style={{backgroundColor:props.mode ==='dark'? 'grey':'white',color: props.mode==='dark'?'white':'#042743'}}
        id="myBox"
        rows="8"
      ></textarea>
     </div>
     <button className="btn btn-primary mx-1" 
     onClick={handleUpClick}>
      convert to uppercase</button>

      <button className="btn btn-primary" 
     onClick={handleLoClick}>
      convert to lowercase</button>

      <button className="btn btn-primary mx-1" 
     onClick={handleItalicClick}>
      convert to Italic</button>
  </div>
  <div className="container my-3">
    <h2>your text summary</h2>
    <p>{text.split(" ").length} words and {text.length}chracter</p>
    <p>{0.008 * text.split(" ").length}minutes read</p>
    <h3>preview</h3>
     <p>{text.length>0?text:"enter something in the text box about to preview it here to here"}</p>
    
  </div>
  </>
  )
}