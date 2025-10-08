import { useForm } from "react-hook-form";
import scss from "./admin.module.scss";
import { useProducts } from "../../../hooks/products/useProducts";

interface IData {
  name: string;
  mainImage: string;
  backImage: string;
  price: number;
  description: string;
  _id?: number | string;
  count: number;
}

const Admin = () => {
  const { register, handleSubmit, reset } = useForm<IData>();
  const { createProduct } = useProducts();

  const handleData = (data: IData) => {
    createProduct(data);
    reset();
  };

  return (
    <div className={scss.container}>
      <div className="container">
        <form onSubmit={handleSubmit(handleData)} className={scss.admin}>
          <input {...register("name")} type="text" placeholder="name..." />
          <input
            {...register("mainImage")}
            type="text"
            placeholder="mainImg..."
          />
          <input
            {...register("backImage")}
            type="text"
            placeholder="backImg..."
          />
          <input {...register("price")} type="text" placeholder="price..." />
          <input
            {...register("description")}
            type="text"
            placeholder="description..."
          />
          <button type="submit">Add</button>
        </form>
      </div>
    </div>
  );
};

export default Admin;
