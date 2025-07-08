import axios from 'axios';
import { Product } from '../types/Product';

const API_URL = 'http://localhost:8080/api/products';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

export const getProducts = async (): Promise<Product[]> => {
    const response = await axiosInstance.get('');
    // Si le backend ne fournit pas d'imageUrl, vous pouvez en ajouter ici
    // Cette étape est optionnelle si vous préférez gérer cela dans le composant
    return response.data.map((product: Product) => ({
        ...product,
        // Vous pouvez laisser imageUrl undefined pour utiliser la logique dans le composant
        // ou définir une URL par défaut ici
    }));
};

// Nouvelle fonction pour récupérer un produit par son ID
export const getProductById = async (id: number): Promise<Product> => {
    const response = await axiosInstance.get(`/${id}`);
    return response.data;
};