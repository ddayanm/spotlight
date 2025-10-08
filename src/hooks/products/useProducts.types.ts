 export interface IProductState {
  products: IProduct[];
  oneProduct: IProduct | null;
  createProduct: (newProduct: IProduct) => Promise<void>;
  readProduct: () => Promise<void>
  deleteProduct: (id: number) => Promise<void>  
  readOneProduct: (id: number) => Promise<void>
  editProduct: (id : number, editedProduct: Partial<IProduct>) => Promise<void>
  isPosting: boolean
  isLoading: boolean

}
 export interface IProduct {
  name: string;
  mainImage: string;
  price: number;
  backImage: string;
  description: string;
  _id?: number | string;
  count:number
}

export interface IBasketState {
  basket: IProduct[]
  addToBasket: (product: IProduct) => void
  increment: (id: number)  => void
  decrement: (id: number)  => void
 deleteBasket: (id: number) => void
  isPosting: boolean
  isLoading: boolean
  subPrice: number
}