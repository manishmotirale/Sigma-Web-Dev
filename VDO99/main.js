console.log('Exercise 16 - Solution & Shoutouts');

const express = require('express')
const app = express()
const mongoose = require('mongoose')
const Employee = require("./models/Employee")

mongoose.connect('mongodb://localhost:27017/company')
const port = 3000

const getRandom = (arr) => {
    let rno = Math.floor(Math.random() * (arr.length - 1))
    return arr[rno]
}

app.set('view engine', 'ejs')

app.get('/', (req, res) => {
    res.render('index', { foo: 'FOO' });
});
app.get('/generate', async (req, res) => {
    //clear the collection employee
    await Employee.deleteMany({})
    
    //Generate random data
    let randomNames = ["Rohan", "Sohan", "Radhey", "Raju"]
    let randomLang = ["Python", "JS", "C++", "Java"]
    let randomCities = ["Bilaspur", "Amravati", "Jalgaon", "Kolkata"]
    for (let index = 0; index < 10; index++) {
        let e = await Employee.create({
            name: getRandom(randomNames),
            salary: Math.floor(Math.random() * 22000),
            lang: getRandom(randomLang),
            city: getRandom(randomCities),
            isManager: Math.random() > 0.5 ? true : false
        })
        // await e.save()
        console.log(e);
    }
    res.render('index', { foo: 'FOO' });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})