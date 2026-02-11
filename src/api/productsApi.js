import axiosInstance from "./axiosInstance";

export const getAllProducts = () => {
  return axiosInstance.get("/products");
};

export const getSingleProduct = (id) => {
  return axiosInstance.get(`/products/${id}`);
};

export const getCategories = () => {
  return axiosInstance.get("/products/categories");
};
