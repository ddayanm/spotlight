import { create } from "zustand";
import axios from "axios";
import type { IProductState } from "./useProducts.types";
import { API } from "../../constants/api";
export const useProducts = create<IProductState>((set) => ({
  products: [],
  oneProduct: null,
  isLoading: false,
  isPosting: false,
  createProduct: async (newProduct) => {
    set({ isPosting: true });
    try {
      const response = await axios.post(API, newProduct);
      set((state) => ({
        products: [...state.products, response.data],
        isPosting: false,
      }));
    } catch (error: any) {
      console.log(error.message);
    }
  },
  readProduct: async () => {
    set({ isPosting: true });
    try {
      const { data } = await axios.get(API);
      set({ products: data.data, isPosting: false });
    } catch (error: any) {
      console.log(error.message);
    }
  },
  deleteProduct: async (id) => {
    set({ isPosting: true });

    try {
      await axios.delete(`${API}/${id}`);
      set((state) => ({
        products: [...state.products.filter((item) => item._id !== id)],
        isPosting: false,
      }));
    } catch (error: any) {
      console.log(error.message);
    }
  },
  readOneProduct: async (id) => {
    set({ isPosting: true });

    try {
      const { data } = await axios.get(`${API}/${id}`);
      set({ oneProduct: { ...data, count: 1 }, isPosting: false });
    } catch (error: any) {
      console.log(error.message);
    }
  },
  editProduct: async () => {
    set({ isPosting: true });
    try {
    } catch (error) {}
  },
}));
