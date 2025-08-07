// import { API_URL } from "@/endpoint";
import {product,products} from "../mocks/product";
import axios from "axios";
import { Product } from "../interfaces/product";
export async function fetchProducts(): Promise<Product[]> {
  try {
    // const response = await axios.get(`${API_URL}/countries`);
    // return response.data;
    return products
  } catch (error) {
    throw new Error('Failed to fetch Product');
  }
}

export async function fetchProductDetail(): Promise<Product> {
  try {
    return product
  } catch (error) {
    throw new Error('Failed to fetch Product');
  }
}