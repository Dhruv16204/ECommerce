import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { addToCart } from "../features/cartSlice";

const ProductCard = ({ item }) => {
    const dispatch = useDispatch();

    return (
        <div className="productCard">
            <img
                className="productCard__image"
                src={item.thumbnail}
                width="150"
                alt={item.title}
            />
            <h3 className="productCard__title">{item.title}</h3>
            <p className="productCard__price">${item.price}</p>
            <button
                className="productCard__button"
                onClick={() => {
                    dispatch(addToCart(item));
                    toast.success("Added to cart");
                }}
            >
                Add To Cart
            </button>
        </div>
    );
}

export default ProductCard;

