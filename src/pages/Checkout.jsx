import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { addToCart, decrementFromCart, removeFromCart } from "../features/cartSlice";


const Checkout = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems);



    const total = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    return (
        <div>
            <Navbar />
            <h1 className="checkoutTitle">Checkout</h1>

            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="checkoutItems">
                    {cartItems.map((item) => (
                        <div className="checkoutItem" key={item.id}>
                            <img
                                className="checkoutItem__image"
                                src={item.thumbnail}
                                width="150"
                                alt={item.title}
                            />
                            <div>
                                <h3 className="checkoutItem__title">{item.title}</h3>
                                <p className="checkoutItem__meta">
                                    ${item.price} x {item.quantity}
                                </p>
                            </div>

                            <div style={{ display: "flex", gap: 8, alignItems: "center", justifySelf: "end" }}>
                                <button
                                    onClick={() => {
                                        dispatch(decrementFromCart(item.id));
                                        toast.success("Decreased");
                                    }}
                                >
                                    -
                                </button>
                                <button
                                    onClick={() => {
                                        dispatch(removeFromCart(item.id));
                                        toast.success("Removed from cart");
                                    }}
                                >
                                    Remove
                                </button>
                                <button
                                    onClick={() => {
                                        dispatch(addToCart(item));
                                        toast.success("Increased");
                                    }}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <h2>Total: ${total}</h2>
        </div>
    );
};

export default Checkout;

