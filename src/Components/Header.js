import {Link} from "react-router";

export default function Header(){

    return (
  <header className="bg-[#ff5200] font-sans shadow-md font-medium">
   {/* First div: swiggy ka logo,signup. */}

    <div className="flex justify-between container mx-auto  items-center py-6 px-4">
      {/* Logo  */}
      <img className="w-40 h-12 object-contain"src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"/>
    
      <div className="flex gap-8 items-center text-white  text-sm sm:text-base">
        <a target="_blank" href="https://www.swiggy.com/corporate/" className="hover:underline hover:text-black transition-colors duration-300">Swiggy Corporate</a>
        <a target="_blank" href="https://partner.swiggy.com/login#/swiggy"className="hover:underline hover:text-black transition-colors duration-300">Partner with Us</a>
        <a className="border border-white py-2 px-4 rounded-full hover:bg-white hover:text-[#ff5200] transition-all duration-300">Get The App</a>
        <a className="bg-black text-white border border-black py-2 px-4 rounded-full hover:bg-white hover:text-black duration-300">Sign In</a>
      </div>

      </div>
   

  {/* Second div: order food and groceries with two image */}
 <div className="pt-16 pb-8 relative">
    <img className="h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
    <img className="h-110 w-60 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
  <div className="max-w-[60%] text-5xl text-white font-bold container mx-auto text-center">
     Order Food and groceries. Discover best restaurants. Swiggy it!
    </div>

  {/* Inputs */}
  <div className="max-w-[70%] container mx-auto flex gap-5 mt-10">
    <input
      className="bg-white w-[40%] text-xl px-6 py-4 rounded-2xl hover:shadow-lg"
      placeholder="Enter your delivery location"
    />
    <input
      className="bg-white w-[55%] text-xl px-6 py-4 rounded-2xl hover:shadow-lg "
      placeholder="Search for restaurant and items for more"
    />
  </div>
</div>

{/* Third div: four images  */}
<div className="max-w-[80%] container mx-auto flex">
 <Link to="/restaurant">
   <img  className="transition-transform duration-300 hover:scale-105" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/fa01e85b-3057-482d-9523-5289722b1df2_Food4BU.png"></img>
</Link>
<a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1" className="transition-transform duration-300 hover:scale-105">
    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/16/ca34e375-f1bd-4a2e-a3e7-0a20833be83b_IM4BU1.png"></img>
</a>
<a href="https://www.swiggy.com/dineout" className="transition-transform duration-300 hover:scale-105">
    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/8/1/76c30e5a-8adb-4795-bf5b-fa64e9e9e1d3_DO4BU.png"></img>
</a>
<a href="https://www.swiggy.com/genie" className="transition-transform duration-300 hover:scale-105">
    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/31/14033c0b-8907-420b-b72a-d26cfa68dc7b_Genie4BU.png"></img>
</a>


</div>

  </header>


// Now we call the dynamically using Api 
// server side rendring and only send the html document 
);

}