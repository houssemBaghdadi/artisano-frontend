export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    createdAt: Date;
    imageUrl?: string; // Champ optionnel pour l'URL de l'image
}