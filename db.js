// db.js
const mongoose = require('mongoose');

const connectToMongo = () => {
    mongoose.connect("mongodb://localhost:27017/")
    .then(() => {
        console.log('Mongoose connected');
    })
    .catch((e) => {
        console.log('Failed to connect to MongoDB', e);
    });
};

module.exports = connectToMongo;

