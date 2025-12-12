import { dineoutRestaurants } from "../Utils/DineData"
import DineCard from "./DineCard"

export default function DineOption(){
    return(
   <div className="w-[80%] mx-auto mt-20 mb-20">
    <h2 className="text-3xl font-bold text-gray-800 ">Discover best restaurants on Dineout</h2>

    <div className="flex flex-nowrap overflow-x-auto mt-5 gap-3">
        {
      dineoutRestaurants.map((RestData)=><DineCard key={RestData?.info?.id} RestData={RestData}></DineCard>)
        }
    </div>
   </div>
    )
}