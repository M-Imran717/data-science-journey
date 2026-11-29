import datatype from "@/Data Types/data"
export default function Table({data}:{data:datatype[]}){
    return(
           
            <table className="w-full h-full">
                <thead >
                  <tr className="border-1">
                    <th className="border-1">Time(s)</th>
                    <th className="border-1"> Velocity(m/s)</th>
                    <th className="border-1">Displacement(m)</th>
                    <th className="border-1">Acceleration(m/s²)</th>
                  </tr>
                </thead>
                <tbody>
                 {data.map((val:datatype)=>(
                  <tr className="border-1" key={val.time}>
                    <td className="border-1">{val.time}</td>
                    <td className="border-1">{val.velocity}</td>
                    <td className="border-1">{val.displacement}</td>
                    <td className="border-1">{val.acceleration}</td>
                  </tr>
                ))}
             </tbody>
             </table>
        
    )
}