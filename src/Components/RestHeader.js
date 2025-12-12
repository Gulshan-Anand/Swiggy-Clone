import { useSelector } from "react-redux";
import { Link } from "react-router";

export default function RestHeader(){

const counter = useSelector(state=> state.cartslice.count);

    return(
       <div>
       <header className="bg-white shadow-sm">
  <div className="container mx-auto py-4 px-6 flex justify-between items-center">
    
    {/* Logo / Brand */}
    <p className="text-3xl font-bold text-orange-600 tracking-tight">
      Swiggy
    </p>
    
    {/* Cart */}
    <Link to="/Checkout">
    <p className="text-2xl font-semibold text-gray-700 hover:text-gray-900 transition-colors duration-200 cursor-pointer">
      Cart { `(🧺${counter})`}
    </p>
   </Link>
  </div>
</header>

       </div>
    )
}