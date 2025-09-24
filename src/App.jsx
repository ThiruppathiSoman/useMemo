import { useMemo } from "react";
import { useState } from "react"


function App() {
  const[number, setNumer] = useState(0);
  const[dark,setDark] = useState(false);

  const numberValue = useMemo(()=>{
    return slowFunction(number)
  },[number])

  const thameStyle=useMemo(()=>{
    return {
    backgroundColor: dark ? "red" : "yellow",
    color:dark ? "black":"green"
    }
  },[dark])
  

  return (
    <div>
      <input type="number" value={number} onChange={(e)=>setNumer(e.target.value)} />
      <button onClick={()=>setDark((curr)=>!curr)}>Click</button>
      <div style={thameStyle}>{numberValue}</div>
    </div>
  )
}

export default App

function slowFunction(num){
  console.log("running slow")
  for(let i=0; i<100000000;i++)
  return num*2;
}













































// import { useEffect, useMemo } from "react";
// import { useState } from "react"

// function App() {
//   const[number,setNumber] = useState("");
//   const[dark, setDark] = useState(false);

//   const inputValue = useMemo(()=>{
//     return slowFunction(number) // retun value
//   },[number])

//   const display = useMemo(()=>{
//     return {
//       backgroundColor: dark ? "yellow" : "green",
//       color: dark ? "green" : "yellow",
//     }
//   },[dark])
// //Example
//   useEffect(()=>{
//     console.log("them chnage")
//   },[display])

//   return (
//     <div>
//       <input type="number" value={number} onChange={(e)=>setNumber(e.target.value)} />
//       <button onClick={()=>setDark((cur)=>!cur)}>addthe</button>
//       <p style={display}>{inputValue}</p>
//     </div>
//   )
// }

// export default App

// function slowFunction(num){
//   console.log("running slow")
//   for(let i=0; i<100; i++)
//     return num*2
// }


// // import { useMemo, useState } from 'react'

// // function App() {
// //   const[number,setNumber] = useState(0);
// //   const[dark,setDark] = useState(false);

// //   const numberVal = useMemo(()=>{
// //     return slowFunction(number)
// //   },[number])

// //   const styleColors = {
// //     backgroundColor:dark? "red" : "green",
// //     color:dark ? "white" : "red"
// //   }
// //   return (
// //     <>
// //     <input type='number' value={number} onChange={(e)=>setNumber(e.target.value)} />
// //     <button onClick={()=>setDark((dark)=>!dark)}>Writing</button>
// //     <p style={styleColors}>{numberVal}</p>

// //     </>
// //   )
// // }

// // function slowFunction(num){
// // for(let i=0;i<100;i++)
// // return num*2
// // }
// // export default App