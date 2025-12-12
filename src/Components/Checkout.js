import { useSelector } from "react-redux";

export default function Checkout() {
  const items = useSelector((state) => state.cartslice.items);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>

      {items.length === 0 ? (
        <p className="text-gray-600 text-lg">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={item.id || index}
              className="p-4 border rounded shadow-sm bg-white"
            >
              <h2 className="text-xl font-semibold">{item.name}</h2>
              {/* Optionally add more details here like quantity, price, etc. */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
