import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

// Produits possédant UNE variante à moins de 1600 € ET avec du stock.
// $elemMatch force les deux conditions à porter sur la MÊME variante.
// Sans lui ({ "variants.price": { $lt: 1600 }, "variants.stock": { $gt: 0 } }),
// les conditions pourraient être satisfaites par deux variantes différentes
// (ex. Laptop Pro 14 : black à 1499 sans stock + silver à 1899 avec stock).
const result = await products.find({
  variants: {
    $elemMatch: {
      price: { $lt: 1600 },
      stock: { $gt: 0 },
    },
  },
}).toArray();

console.log(result);

await client.close()
