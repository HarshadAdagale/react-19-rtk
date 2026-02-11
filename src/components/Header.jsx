import AddToCart from "./AddToCart.jsx";
import {Link} from "react-router-dom";

const Header = () => {
    return (<>
        <header>
            <div className="logo">
                MyShop
            </div>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                </ul>
            </nav>
                <AddToCart />
        </header>
    </>)
}

export default Header;