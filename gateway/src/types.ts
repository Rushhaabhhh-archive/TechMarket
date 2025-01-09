export interface IProduct {
    _id: string;
    name: string;
    price: number;
    quantity: number;
  }
  
  export interface ICreateProductInput {
    name: string;
    price: number;
    quantity: number;
  }
  
  export interface IUpdateProductInput {
    id: string;
    name: string;
    price: number;
  }