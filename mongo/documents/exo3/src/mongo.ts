import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

// Requête du développeur (INCORRECTE) :
//   { $set: { stock: { quantity: 8 } } }
// $set remplace tout le sous-document "stock" : le document obtenu aurait
//   stock: { quantity: 8 }
// et reserved + warehouse seraient perdus.
//
// Requête corrigée : la notation par point ne cible que quantity.
const product = await products.findOne({ name: "Laptop Pro 14" });

await products.updateOne(
  { _id: product!._id },
  {
    $set: {
      "stock.quantity": 8,
    },
  },
);

const result = await products.findOne({ _id: product!._id });

// stock: { quantity: 8, reserved: 3, warehouse: "PAR" }
console.log(result);

await client.close()
