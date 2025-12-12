import { GroceryGridCard } from "../Utils/GroceryData"
import Grocerycard from "./Grocerycard"

export default function GroceryOption(){
    return(
        
      <div className=" w-[80%] container mx-auto mt-20 ">
<h1 className="text-3xl font-bold text-gray-800 mb-6">Shop groceries on instamart</h1>

<div className="conatiner mx-auto flex flex-nowrap overflow-x-auto mt-10 mr-9 gap-4">
  {/* run a loop so that it can take data one by one  */}
  {
    GroceryGridCard.map((foodData)=><Grocerycard key={foodData.id} foodData={foodData}></Grocerycard>)
  }
  </div>

  </div> 
           
    )
}