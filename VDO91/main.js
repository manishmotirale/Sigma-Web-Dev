console.log("ejs Template Engine in Express");

const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');

// Route for the home page
app.get('/', (req, res) => {
    let siteName = "Adidas";
    let searchtxt = "Search Now";
    let arr = [1, 54, 65]
    res.render("index", { siteName: siteName, searchtxt: searchtxt, arr: arr });
});

// Route for the blog page with a dynamic slug
app.get('/blog/:slug', (req, res) => {
    let blogTitle = "Adidas why and when?";
    let blogContent = "It's a very good brand";
    res.render("blogpost", { blogContent: blogContent, blogTitle: blogTitle });
});

// Start the server
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});