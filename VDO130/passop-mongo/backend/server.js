const express = require('express');
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv').config();
const bodyParser = require('body-parser');
const cors = require('cors');


// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

//DataBase Name
const dbName = 'passop';
const app = express();
const PORT = 3000;
app.use(bodyParser.json());
app.use(cors());

client.connect();

//Get all the passwords
app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult);
});

//
app.post('/', async (req, res) => {
    const password = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.insertOne(password);
    res.send({success: true, result: findResult});
});

//Delete a password by ID
app.delete('/', async (req, res) => {
    const password = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.deleteOne(password);
    res.send({success: true, result: findResult});
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});