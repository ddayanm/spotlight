import { useEffect } from "react";
import { useBasket } from "../../../hooks/products/useBasket";

import scss from "./basket.module.scss";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';
const Basket = () => {
  const navigate = useNavigate()
  const { basket, increment, decrement,deleteBasket } = useBasket();
  const subPrice = useBasket((state) =>
    state.basket.reduce((acc, item) => acc + item.price * item.count, 0)
  );
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.cart}>
          <div className={scss.carts}>
            <div className={scss.h}>
              <h1>Your cart</h1>
              <p>Continue shopping</p>
            </div>
            <div className={scss.prices}>
              <h2>PRODUCT</h2>
              <div className={scss.p}>
                <h2>QUANTITY</h2>
                <h2>TOTAL</h2>
              </div>
            </div>
            <hr />
            {basket?.map((item) => (
              <div key={item._id} className={scss.block}>
                <div className={scss.image}>
                  <img src={item.mainImage} alt="" />
                  <div className={scss.prod}>
                    <h4>{item.name}</h4>
                    <p>${item.price}</p>
                  </div>
                </div>
                <div className={scss.count}>
                  <button onClick={() => decrement(item._id)}>-</button>
                  {item.count}
                  <button onClick={() => increment(item._id)}>+</button>
                  <span>
                    <RiDeleteBin6Line style={{cursor: "pointer"}} onClick={()=> deleteBasket(item._id)}/>
                  </span>
                </div>
                <div className={scss.price}>
                  <span>${item.price}</span>
                </div>
              </div>
            ))}
            <hr />
            {basket.length > 0 && (
              <div className={scss.btns}>
                <div className={scss.sub}>
                  <h5>Subtotal</h5>
                  <p>${subPrice} CAD</p>
                </div>
                <span>Taxes and shipping calculated at checkout</span>
                <button onClick={()=> navigate("/buy")}>Check out</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Basket;
