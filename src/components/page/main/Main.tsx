import { useEffect } from "react";
import { useProducts } from "../../../hooks/products/useProducts";
import scss from "./main.module.scss";
import { useNavigate, useParams } from "react-router-dom";
import { MdDeleteOutline } from "react-icons/md";
import { LiaEditSolid } from "react-icons/lia";
const Main = () => {
  // const {id} = useParams()
  const { readProduct, products, deleteProduct } = useProducts();
  const navigate = useNavigate();
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.main}>
          <div className={scss.cards}>
            {products?.map((item) => (
              <div key={item._id} className={scss.card}>
                <img
                  onClick={() => navigate(`/product/${item._id}`)}
                  src={item.mainImage}
                  alt=""
                />
                 {/* <img
                  onClick={() => navigate(`/product/${item._id}`)}
                  src={item.backImage}
                  alt=""
                /> */}
                <div className={scss.text}>
                  <p>{item.name}</p>
                  <span>${item.price} CAD</span>
                </div>
                <div className={scss.icons}>
                  <MdDeleteOutline onClick={() => deleteProduct(item._id)} />
                  <LiaEditSolid />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
