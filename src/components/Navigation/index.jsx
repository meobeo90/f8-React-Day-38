import { NavLink } from "react-router";
function Navigation() {
    return (
        <div className="fixed left-0 top-0 bottom-0 bg-white border-r border-r-gray-200 item-start justify-center h-screen">
            <nav className="w-full p-6 h-screen">
                <ul className="flex flex-col text-center gap-8 h-screen">
                    <li><NavLink to="/" className="nav-link">Home</NavLink></li>
                    <li><NavLink to="/counter" className="nav-link">Counter</NavLink></li>
                    <li><NavLink to="/countdown" className="nav-link">Count Down</NavLink></li>
                    <li><NavLink to="/shopping-cart" className="nav-link">Shopping Cart</NavLink></li>
                </ul>
            </nav>
        </div>
     
    )
}
export default Navigation;