const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://instagram-admin:<MongoDb6207>@instatgram-clone.sp407sb.mongodb.net/instagramDB?appName=instatgram-clone";

async function run() {
  try {
    const client = new MongoClient(uri);
    await client.connect();
    console.log("✅ Connected!");
    await client.close();
  } catch (err) {
    console.error(err);
  }
}

run();