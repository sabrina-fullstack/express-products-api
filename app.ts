// On importe Express, ainsi que les types Request et Response
import express, { Request, Response } from "express";

// On crée une instance de l'application Express
const app = express();

// Le port sur lequel notre serveur va écouter
const PORT = 3000;

// Permet de lire le JSON envoyé dans le corps des requêtes (req.body)
app.use(express.json());

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    title: "Product 1",
    price: 10,
    description: "Description for Product 1",
  },
  {
    id: 2,
    title: "Product 2",
    price: 20,
    description: "Description for Product 2",
  },
  {
    id: 3,
    title: "Product 3",
    price: 30,
    description: "Description for Product 3",
  },
];

// On crée une route pour afficher la liste des produits
app.get("/api/products", (req: Request, res: Response) => res.json(products));

// On crée une route pour afficher un produit spécifique par son ID
app.get("/api/products/:id", (req: Request, res: Response) => {
  const productId = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === productId);
  if (product) {
    res.json(product);
  } else {
    res.status(404).send("Product not found");
  }
});

// On crée une route pour créer un nouveau produit
app.post("/api/products", (req: Request, res: Response) => {
  const newProduct = req.body as Product;
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// On crée une route pour mettre à jour un produit existant
app.put("/api/products/:id", (req: Request, res: Response) => {
  const productId = parseInt(req.params.id, 10);
  const updatedProduct = req.body as Product;
  const productIndex = products.findIndex((p) => p.id === productId);
  if (productIndex !== -1) {
    products[productIndex] = updatedProduct;
    res.json(updatedProduct);
  } else {
    res.status(404).send("Product not found");
  }
});

// On crée une route pour supprimer un produit existant
app.delete("/api/products/:id", (req: Request, res: Response) => {
  const productId = parseInt(req.params.id, 10);
  const productIndex = products.findIndex((p) => p.id === productId);
  if (productIndex !== -1) {
    products.splice(productIndex, 1);
    res.sendStatus(204);
  } else {
    res.status(404).send("Product not found");
  }
});

// On lance le serveur Express
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app; 
