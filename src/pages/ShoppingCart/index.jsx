import ProductCart from "@/components/ProductCart";
import { useEffect, useState } from "react";


function ShoppingCart() {
    const [products, setProducts] = useState([]);
    useEffect (()=> {
        fetch("https://api01.f8team.dev/api/products")
        .then((res)=>res.json())
        .then((data)=> {setProducts(data.data.items)
            console.log(data);
            
        })
    }, []);
    return (
        <div className="grid grid-cols-3 gap-4 p-4">
            {products.map((product)=> (
                <ProductCart key={product.id} product={product}/>
            ))}
        </div>
    )
}
export default ShoppingCart;