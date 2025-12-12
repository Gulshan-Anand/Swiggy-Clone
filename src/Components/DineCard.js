export default function DineCard({RestData}){

    return (
       <div className="max-w-sm flex-none rounded-xl overflow-hidden shadow-lg transform transition duration-300 hover:scale-105">
        <a  target="_blank" href={RestData.cta.link}>
  <div className="relative">
    <img
      className="w-80 h-52 object-cover mt-5"
      src={`https://media-assets.swiggy.com/swiggy/image/upload/${RestData?.info?.mediaFiles[0]?.url}`}
      alt={RestData?.info?.name || "Restaurant"}
    />

    {/* Gradient for better text visibility */}
    <div className="absolute inset-0 bg-gradient-to-m from-black/70 via-black/40 to-transparent"></div>

    {/* Restaurant name */}
    <p className="absolute bottom-3 left-4 text-white text-l font-semibold drop-shadow-md">
      {RestData?.info?.name}
    </p> 

    {/* Rating */}
    <div className="absolute bottom-3 right-4 bg-green-600 text-white text-sm px-2 py-1 rounded-full shadow-md">
      ⭐ {RestData?.info?.rating?.value}
    </div>
  </div>
  </a>
</div>

    )
}