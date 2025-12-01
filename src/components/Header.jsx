import useCart from "@/hooks/useCart";
import { ShoppingCart } from "lucide-react";
import { useCallback, useState } from "react";
import CartDropdown from "./CartDropdown";

function Header() {
    const { totalQuantity } = useCart();
    const [open, setOpen] = useState(false);

    const handleMouseEnter = useCallback(() => setOpen(true), []);
    const handleMouseLeave = useCallback(() => setOpen(false), []);

    return (
        <header className="w-full bg-white shadow-xl px-6 py-4 border-1 border-gray-200 flex justify-between items-center sticky top-0 z-50 rounded-2xl">      
            <h1 className="text-3xl font-extrabold tracking-tight text-amber-600">Shopping App</h1>
         
            <div
                className="relative inline-block"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
        
                <div className="cursor-pointer relative flex items-center justify-center p-2 rounded-xl transition duration-150 hover:bg-amber-50">
                    <ShoppingCart className="size-10 text-gray-700" />

                    {totalQuantity > 0 && (
                        <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold ring-2 ring-white shadow-md">
                            {totalQuantity}
                        </span>
                    )}
                </div>
                {open && (
                    <div 
                        className="absolute top-full right-0 z-50 w-80 -translate-y-px" 
                    >
                        <div className="translate-y-3"> 
                            <CartDropdown isOpen={open} />
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
export default Header;

