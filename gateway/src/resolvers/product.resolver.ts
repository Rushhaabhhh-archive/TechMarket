import { ProductService } from "../services/product.service";  

const productResolvers = {
  Query: {
    product: async (_: any, { id }: { id: string }) => {
      return await ProductService.getById({ id });
    },
    products: async () => {
      return await ProductService.getAll();
    },
  },
  Mutation: {
    createProduct: async (_: any, { input }: { input: { name: string; price: number; quantity: number } }) => {
      return await ProductService.post({ input });
    },
    updateProduct: async (_: any, { id, name, price }: { id: string; name: string; price: number }) => {
      return await ProductService.update({ id, name, price });
    },
    deleteProduct: async (_: any, { id }: { id: string }) => {
      return await ProductService.delete({ id });
    },
  },
};

export default productResolvers;
