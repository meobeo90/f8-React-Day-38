import useCart from "@/hooks/useCart";
import PropTypes from "prop-types";
import {Minus, Plus, X} from "lucide-react";
function CartDropdown({ isOpen }) {
  const { items, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();
  const productLabel = items.length === 1 ? "Product" : "Products";
  if (!isOpen) return null;

  return (
    <div className="bg-white border border-gray-400 rounded-2xl shadow-2xl p-4 w-80 z-10">

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <h3 className="h3-style font-bold">Product Cart({items.length} {productLabel})</h3>
          {items.map((item) => (
            <div key={item.id} className="flex justify-between mb-3">
              
              <span className="font-bold">{item.title}</span>

              <div className="flex items-center gap-3">
                <Minus onClick={() => updateQuantity(item.id, item.quantity - 1)} className="cursor-pointer p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-600 border border-gray-200"></Minus>
                <span>{item.quantity}</span>
                <Plus onClick={() => updateQuantity(item.id, item.quantity + 1)} className="cursor-pointer p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-600 border border-gray-200"></Plus>
                <X className="text-red-500 size-5 cursor-pointer" onClick={() => removeFromCart(item.id)}>
                </X>
              </div>
            </div>
          ))}

          <p className="p-style font-bold mt-3">Total: {totalPrice.toLocaleString('en-EN')} USD</p>

          <button
            onClick={clearCart}
            className="smBtn bg-amber-500"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

CartDropdown.propTypes = {
  isOpen: PropTypes.bool.isRequired,
};

export default CartDropdown;
