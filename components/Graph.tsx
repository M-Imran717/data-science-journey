"use client";
import datatype from "@/Data Types/data";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function Graph({data}:{data:datatype[]}){
    return(
        
        <ResponsiveContainer width={"100%"} height={"100%"}>
        <LineChart height={200} width={500} data={data}>
          <CartesianGrid strokeDasharray="3 3"/>
          <XAxis label={{value:"Time(s)",position:"insideBottom",offset:-5}}/>
          <YAxis label={{value:"Value",angle:-90, position:"insideLeft"}}/>
          <Tooltip/>
          <legend/>
          <Line type={"monotone"} dataKey="velocity" stroke="blue" name="Velocity(m/s)"/>
          <Line type={"monotone"} dataKey="displacement" stroke="green" name="Displacement(m)"/>
          <Line type={"monotone"} dataKey="acceleration" stroke="red" name="Acceleration(m/s²)"/>

  </LineChart>
  </ResponsiveContainer>

    )
}