import { imageGridCards } from "../Utils/FoodData"
import FoodCard from "./FoodCard"

export default function FoodOption(){

    return(
      <div className="mt-20 w-[80%] container mx-auto ">
<h1 className="text-3xl font-bold text-gray-800 ">Discover Our Best food Options 🍽️</h1>

<div className="conatiner mx-auto flex flex-wrap mr-10 mt-10 gap-9">
  {/* run a loop so that it can take data one by one  */}
  {
    imageGridCards.map((foodData)=><FoodCard key={foodData.id} foodData={foodData}></FoodCard>)
  }
  </div>

  </div>
    )
}