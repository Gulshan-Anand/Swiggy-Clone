import { Link } from "react-router";

export default function RestCard({restInfo}){

   return (
    <Link to={"/city/delhi/"+restInfo?.info?.id}>
  <div className="max-w-[280px] mb-2 transform transition duration-200 hover:scale-95">
    {/* Restaurant Image */}
    <img
      className="w-70 h-45 object-cover rounded-xl"
      src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restInfo?.info?.cloudinaryImageId}
      alt={restInfo?.info?.name || "Restaurant Image"}
    />

    {/* Restaurant Details */}
    <div className="w-[95%] mt-3 mx-auto">
      <h1 className="text-2xl font-bold text-gray-800">
        {restInfo?.info?.name}
      </h1>

      <div className="flex items-center gap-5 mt-2 text-gray-600">
        <span className="text-lg flex items-center gap-1">
          ⭐ {restInfo?.info?.avgRating}
        </span>
        <span className="text-lg font-medium">
          {restInfo?.info?.sla?.slaString}
        </span>
      </div>

      <div className="text-gray-700 text-lg mt-1 h-7 overflow-hidden">
        {restInfo?.info?.cuisines.join(", ")}
      </div>
    </div>
  </div>
  </Link>
);


}