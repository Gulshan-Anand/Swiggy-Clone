import { useState } from "react";
import { useParams } from "react-router"

export default function SearchFood(){

    const {id}= useParams();

    const [Food, SetFood] =useState("")

    return(
        <div className="w-[80%] mx-auto mt-20">
            <input className="w-full pl-10 py-4 text-2xl bg-fuchsia-50 rounded-4xl text-black font-bold" placeholder="Search here" onChange={(e)=>SetFood(e.target.value)}></input>
        </div>
    )
}