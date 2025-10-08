import { create } from "zustand";
import type { IBasketState, IProduct } from "./useProducts.types";

export const useBasket = create<IBasketState>((set, get) => ({
  basket: JSON.parse(localStorage.getItem("basket") || "[]"),
  isPosting: false,
  isLoading: false,

  addToBasket: (product: IProduct) => {
    set((state) => {
      const newBasket = [...state.basket, product];
      localStorage.setItem("basket", JSON.stringify(newBasket));
      return { basket: newBasket };
    });
  },
  increment: (id: number | string) => {
    set((state) => {
      const newBasket = state.basket.map((item) =>
        item._id === id ? { ...item, count: item.count + 1 } : item
      );
      localStorage.setItem("basket", JSON.stringify(newBasket));
      return { basket: newBasket };
    });
  },
  decrement: (id: number | string) => {
    set((state) => {
      const newBasket = state.basket.map((item) =>
        item._id === id
          ? { ...item, count: item.count > 1 ? item.count - 1 : item.count }
          : item
      );
      localStorage.setItem("basket", JSON.stringify(newBasket));
      return { basket: newBasket };
    });
  },
  deleteBasket: (id) => {
    set((state) => {
      const newBasket = state.basket.filter((item) => item._id !== id);
      localStorage.setItem("basket", JSON.stringify(newBasket));
      return {basket: newBasket}
    });
  },
  get subPrice() {
    return get().basket.reduce((acc, item) => acc + item.price * item.count, 0);
  },
}));
