const { MongoClient, ObjectId} = require('mongodb');

const client = new MongoClient(process.env.MONGO_URI);

exports.connectDB = async () => {
    try {
        await client.connect();
        console.log("conctado ao MongoDB");
    } catch (err){
        console.log("erro ao conectar: ", err);
    }
}