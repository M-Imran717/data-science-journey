"use client";

import Table from "@/components/Table";
import Graph from "@/components/Graph";
import UserInput from "@/components/UserInput";
import datatype from "@/Data Types/data";
import { useState } from "react";
const initialData:datatype[] = [
  { velocity: 5,  displacement: 0,  acceleration: 2, time: 0 },
  { velocity: 7,  displacement: 6,  acceleration: 2, time: 1 },
  { velocity: 9,  displacement: 14, acceleration: 2, time: 2 },
  { velocity: 11, displacement: 24, acceleration: 2, time: 3 },
  { velocity: 13, displacement: 36, acceleration: 2, time: 4 },
];

export default function Home() {

  const [data,setdata] = useState(initialData);

  
  return (
   <div className="min-h-screen flex justify-center items-center p-3 md:p-5">
  <div className="bg-yellow-200 p-3 md:p-5 flex flex-col gap-4 w-full max-w-6xl">
    <div className="bg-white p-3 m-2">
      <h1 className="font-extrabold text-2xl md:text-3xl text-center">Kinematics Playground</h1>
      <p className="text-center">Velocity and Displacement for every second</p>
    </div>
    <div className="flex flex-col md:flex-row justify-center items-start gap-4 m-2">
      <div className="border-2 m-2 w-full md:w-1/3">
        <UserInput onNewData = {setdata} />
      </div>
      <div className="flex flex-col m-2 w-full md:w-2/3 gap-2">
        <div className="bg-white border-2 p-2 w-full md:h-[200px] sm:h-[70px] overflow-y-auto">
          <Table data={data} />
        </div>
        <div className="bg-white border-2 p-2  w-full md:h-[200px] sm:h-[70px]">
          <Graph data={data} />
        </div>
      </div>
    </div>
  </div>
</div>
  );
}
