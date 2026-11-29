export default function UserInput(){
    return(
        <div className="bg-white flex flex-col gap-4 p-4">
            <h1 className="font-bold text-2xl">Input Parameters</h1>
            <p>initial velocity vi(m/s)</p>
            <input className="border-2" type="number" />
            <p>Acceleration a (m/s²)</p>
            <input className="border-2" type="number" />
            <p>Time t (second)</p>
            <input className="border-2" type="number" />
            <button className="bg-blue-200 block">Calculate</button>
        </div>
    )
}