import { useContext } from "react";
import { CartContext } from "./CartContext";

const Cart = () => {
  const { cart } = useContext(CartContext);

  return (
    <>
      {cart.length > 0 ? (
        cart.map((item) => {
          return <div key={item.id}>{item.name}</div>;
        })
      ) : (
        <div>Cart is Empty</div>
      )}
    </>
  );
};
export default Cart;
