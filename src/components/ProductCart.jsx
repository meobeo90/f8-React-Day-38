import PropTypes from "prop-types";
import useCart from "@/hooks/useCart";

function ProductCart ({product}) {
    const { addToCart } = useCart();
    return (
        <div className="flex flex-col justify-between border p-4 rounded-xl shadow-sm bg-white">
            <img src={product.thumbnail} className="w-full h-48 object-cover rounded"/>
            <h3 className="h3-style uppercase text-slate-700">{product.title}</h3>
            <p className="p-style text-amber-500">${(product.price).toLocaleString('en-EN')}</p>
            <button className="mdBtn bg-amber-500" onClick={()=>addToCart(product)}>
                Add to Cart
            </button>
        </div>
    )
}

ProductCart.propTypes = {
    product: PropTypes.object.isRequired,

}
export default ProductCart;