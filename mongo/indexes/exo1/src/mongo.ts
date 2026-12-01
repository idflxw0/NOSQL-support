import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL!);

await client.connect();

const products = client.db("marketplace").collection("products")

const filter = { "categories.id": "accessories" };

// 1. Créer un index sur le champ utilisé par le filtre
await products.createIndex({ "categories.id": 1 });

// 2. Relancer la recherche
const result = await products.find(filter).toArray();

console.log(result);

// 3. Vérifier avec explain() que MongoDB utilise un index
const plan = await products.find(filter).explain("executionStats");

const stats = plan.executionStats;

console.log(JSON.stringify(plan.queryPlanner.winningPlan, null, 2));
console.log({
  totalKeysExamined: stats.totalKeysExamined,
  totalDocsExamined: stats.totalDocsExamined,
  nReturned: stats.nReturned,
});

await client.close()
