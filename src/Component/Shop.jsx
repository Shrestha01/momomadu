import { useContext } from "react";
import products from "../Data/products.json";
import { CartContext } from "./CartContext";

const Shop = () => {
  const { cart, addtoCart } = useContext(CartContext);
  return (
    <>
      <h1>Product Lists</h1>
      <ul>
        {products.products.map((product) => {
          return (
            <div key={product.id}>
              <li>{product.name}</li>
              <button
                className="border-2 border-yellow-200 px-3 py-1 rounded-lg"
                onClick={() => addtoCart(product)}
              >
                add
              </button>
            </div>
          );
        })}
      </ul>
    </>
  );
};

export default Shop;
