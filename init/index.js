
const mongoose = require("mongoose");
const initdata = require("./data.js");
const listing = require("../models/list.js");

const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(mongo_url);
    console.log("Connection successful");

    await initdb();
}

const initdb = async () => {
    await listing.deleteMany({});
   initdata.data= initdata.data.map((obj)=>({...obj,owner:"6b0a98d431565fae6749272f"}));
    await listing.insertMany(initdata.data);
    console.log("Database was initialized");
};

main()
    .then(() => {
        console.log("Initialization completed");
        return mongoose.connection.close();
    })
    .catch((err) => {
        console.error(err);
        return mongoose.connection.close();
    });
