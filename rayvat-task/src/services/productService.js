import axios from "axios";

const API_URL = "https://dummyjson.com";

export const productService = {
  getAllProducts: async (limit = 200) => {
    try {
      const response = await axios.get(`${API_URL}/products?limit=${limit}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || error.message || "Failed to fetch products");
      }
      throw error;
    }
  },

  getProductById: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/products/${id}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || error.message || "Failed to fetch product");
      }
      throw error;
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await axios.post(`${API_URL}/products/add`, productData);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || error.message || "Failed to create product");
      }
      throw error;
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const payload = {
        title: productData.title,
        price: productData.price,
        category: productData.category,
        description: productData.description,
        stock: productData.stock,
      };
      const response = await axios.put(`${API_URL}/products/${id}`, payload);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || error.message || "Failed to update product");
      }
      throw error;
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/products/${id}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data?.message || error.message || "Failed to delete product");
      }
      throw error;
    }
  },
};
