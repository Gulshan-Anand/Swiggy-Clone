import { useEffect, useState } from "react";
import { useParams } from "react-router";
import MenuCard from "./MenuCard"
import { Link } from "react-router";


export default function RestaurantMenu(){
   
    let {id} = useParams();
    const [selected, setSelected] = useState(null);
    console.log(id);

    const [RestData, setRestData] = useState([]);

    useEffect(()=>{
    
        async function fetchData() {
           
           const proxyServer = "https://cors-anywhere.herokuapp.com/"
           const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
           const response = await fetch(proxyServer+swiggyAPI);
           const data = await response.json();
           const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
           const filterData = tempData.filter((items)=> 'title' in items?.card?.card)
           setRestData(filterData);
        }
   
        fetchData();
       },[])

       console.log(RestData);

    return(
        <div>

          {/* button for search for dishes  */}

        <div className="w-[80%] mx-auto mt-20 mb-20">
          <Link to={`/city/delhi/${id}/search`}>
          <p className=" w-full text-center py-5 px-6 bg-gray-100 
    text-2xl 
    font-semibold 
    text-gray-800 
    rounded-4xl 
    shadow-sm 
    hover:bg-gray-300
    transition-colors 
    duration-200
  "
>
  Search for Dishes
</p>

 </Link>
  </div>  

    <div className="w-[80%] mx-auto mt-20 mb-20">

 {/* For Veg Button  */}

    <button className={`
    text-2xl 
    py-2 
    px-8 
    mr-4 
    border 
    rounded-2xl 
    transition-colors 
    duration-200 
    ${
      selected === "veg"
        ? "bg-green-600 text-white border-green-700 hover:bg-green-700"
        : "bg-gray-300 text-black border-gray-400 hover:bg-gray-400"
    }
  `}
  onClick={() => setSelected(selected === "veg" ? null : "veg")}
  aria-pressed={selected === "veg"}
>
  Veg
</button>

{/* For Non-Veg Button  */}

      <button className={`
    text-2xl 
    py-2 
    px-8 
    border 
    rounded-2xl 
    transition-colors 
    duration-200 
    mr-4
    ${
      selected === "nonveg"
        ? "bg-red-500 text-white border-red-600 hover:bg-red-600"
        : "bg-gray-300 text-black border-gray-400 hover:bg-gray-400"
    }
  `}
  onClick={() => setSelected(selected === "nonveg" ? null : "nonveg")}
  aria-pressed={selected === "nonveg"}
>
  Non Veg
</button>

        </div>
       
        <div className="w-[80%] mx-auto mt-20">
          {
            RestData.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodselected={selected}></MenuCard>)
          }
        </div>
        </div>
    )

}