"use client";
import { useState } from "react";
export default function UserInput({onNewData}:any){
const [vi,setV] = useState(0);
const [a,setA] = useState(0);
const [t,setT] = useState(0);

const handleCalculate = async()=>{
    const res = await fetch("http://127.0.0.1:8000/calculate",{
        method : "POST",
        headers: {"Content-Type" : "application/json"},
        body : JSON.stringify({vi:vi,a:a,t:t})
    })
    const result = await res.json()
    onNewData(result.data)
    console.log("Backend se kya aaya:", result)
    onNewData(result.data)
}
    return(
        <div className="bg-white flex flex-col gap-4 p-4">
            <h1 className="font-bold text-2xl">Input Parameters</h1>
            <p>initial velocity vi(m/s)</p>
            <input className="border-2" type="number" value={vi} onChange={(e)=>{setV(Number(e.target.value))}} />
            <p>Acceleration a (m/s²)</p>
            <input className="border-2" type="number" value={a} onChange={(e)=>{setA(Number(e.target.value))}}/>
            <p>Time t (second)</p>
            <input className="border-2" type="number" value={t} onChange={(e)=>{setT(Number(e.target.value))}}/>
            <button className="bg-blue-200 block" onClick={handleCalculate}>Calculate</button>
        </div>
    )
}