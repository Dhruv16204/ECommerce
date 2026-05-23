import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/productSlice";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

const Home = () => {
    const dispatch = useDispatch();
    const { items, loading } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    return (
        <div>
            <Navbar />
            <h1>Products</h1>
            {loading && <p>Loading...</p>}
            <div className="productsGrid">
                {items.map((item) => (
                    <ProductCard
                        key={item.id}
                        item={item}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;
