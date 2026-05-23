import { useSelector } from "react-redux";

import { Link } from "react-router-dom";

const Navbar = () => {

    const count = useSelector(
        (state) => state.cart.cartItems.length
    );

    return (
        <nav>
            <Link to="/home">Home</Link>
            <Link to="/checkout">

                Cart ({count})
            </Link>
        </nav>
    );
}

export default Navbar;
