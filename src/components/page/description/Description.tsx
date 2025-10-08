import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../../../hooks/products/useProducts";
import scss from "./description.module.scss";
import { RiShare2Line } from "react-icons/ri";
import { IoCheckmarkOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { useBasket } from "../../../hooks/products/useBasket";
const Description = () => {
  const { readOneProduct, oneProduct } = useProducts();
  const {addToBasket} = useBasket()
  const { id } = useParams();
  const [isModal, setIsModal] = useState(false);
  const openModal = () => {
    if(oneProduct){
      addToBasket({...oneProduct, count: 1})
      setIsModal(true)
    }
  }
  const closeModal = () => setIsModal(false);
  const navigate = useNavigate()
  useEffect(() => {
    readOneProduct(id);
  }, [id]);
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.description}>
          <div className={scss.id}>
            <div className={scss.image}>
              <img src={oneProduct?.mainImage} alt="" />
              <img src={oneProduct?.backImage} alt="" />
            </div>
            <div className={scss.text}>
              <h2>{oneProduct?.name}</h2>
              <p>${oneProduct?.price} CAD</p>
              <div className={scss.button}>
                <span className={scss.q}>Quantity (1 in cart)</span>
                <button>
                  <span>-</span>1<span>+</span>
                </button>
              </div>
              <div className={scss.btn}>
                <button onClick={openModal}>Add to cart</button>
                <button>Buy it now</button>
              </div>
              <div className={scss.t}>
                <p>
                  This is a demonstration store. You can <br /> purchase
                  products like this <br /> from{" "}
                  <a href="https://coursework.co/">Coursework</a>
                </p>
                <p>{oneProduct?.description}</p>
              </div>
              <div className={scss.li}>
                <ul>
                  <li>Made in the USA</li>
                  <li>
                    Genuine wool broadcloth, white felt <br /> "Coursework C"
                    icon with combined embroidery
                  </li>
                  <li>Soft visor with green satin under visor</li>
                  <li>Vintage hair cloth backed buckram crown</li>
                  <li>Satin taping with cotton sweatband</li>
                  <li>Black leather strap and black metal press closure</li>
                </ul>
              </div>
              <div className={scss.share}>
                <span>
                  <RiShare2Line /> share
                </span>
              </div>
            </div>
            {isModal && (
              <div className={scss.modal}>
                <div className={scss.window}>
                <div className={scss.i}>
                    <span>
                    <IoCheckmarkOutline /> Item added to your cart 
                  </span>
                  <span  onClick={closeModal}><AiOutlineClose style={{cursor: "pointer"}}/></span>
                </div>
                  <div className={scss.name}>
                    <img src={oneProduct?.mainImage} alt="" />
                    <h5>{oneProduct?.name}</h5>
                  </div>
                  <button onClick={()=> navigate("/basket")} className={scss.btn1}>View my cart (1)</button>
                  <button className={scss.btn2}>Check out</button>
                  <p onClick={closeModal}>Continue shopping </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <hr />
    </div>
  );
};

export default Description;
