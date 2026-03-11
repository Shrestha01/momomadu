import ChildComp from "./ChildComp";
import { CartContext } from "./CartContext";
import { useState } from "react";
import Cart from "./Cart";

import Shop from "./Shop";

const Home = () => {
  const [cart, setCart] = useState([]);

  const addtoCart = (product) => {
    console.log("carted added");
    console.log(product.name);
    setCart([...cart, product]);
  };
  return (
    <CartContext.Provider value={{ cart, addtoCart }}>
      <h1 className="text-3xl text-center">Home Page </h1>
      <Shop />
      <Cart />
    </CartContext.Provider>
  );
};

export default Home;
