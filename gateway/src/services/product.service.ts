import Axios from "axios";

const client = Axios.create({
  baseURL: process.env["PRODUCTS_SERVICE_URL"], 
});

const ProductService = {
  async getAll() {
    try {
      // Directly fetch data from the product service without caching
      const data = await client.get("/").then((d) => d.data.result);
      return data;
    } catch (error) {
      throw new Error("Error fetching products: " + (error as any).message);
    }
  },

  async getById({ id }: { id: string }) {
    try {
      return await client.get(`/${id}`).then((d) => d.data.result);
    } catch (error) {
      throw new Error("Error fetching product by ID: " + (error as any).message);
    }
  },

  async post({ input }: { input: any }) {
    try {
      return await client.post("/", input).then((d) => d.data.result);
    } catch (error) {
      throw new Error("Error creating product: " + (error as any).message);
    }
  },

  async update({ id, name, price }: { id: string; name: string; price: number }) {
    try {
      return await client.put(`/${id}`, { name, price }).then((d) => d.data.result);
    } catch (error) {
      throw new Error("Error updating product: " + (error as any).message);
    }
  },

  async delete({ id }: { id: string }) {
    try {
      return await client.delete(`/${id}`).then((d) => d.data.result);
    } catch (error) {
      throw new Error("Error deleting product: " + (error as any).message);
    }
  },
};

export { ProductService };
