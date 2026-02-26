const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))

//app.get or app.post or app.put or app.delete(path, handler)
app.get('/', (req, res) => {
  res.send('Hello World! hey baby')
})

app.get('/about', (req, res) => {
  res.send('Hello World! abot us')
})

app.get('/contact', (req, res) => {
  res.send('Hello World! Conatct')
})

app.get('/blog/:slug', (req, res) => {
  //logic to fetch {slug} from the db
  //for URL : http://localhost:3000/blog/into-to-megha?mode=dark&region=in
  console.log(req.params)  //  will output { slug: 'into-to-megha' }
  console.log(req.query)  //  will output { mode: 'dark', region: 'in' }
  res.send(`Hello ${req.params.slug}`)
})

// app.get('/blog/into-to-js', (req, res) => {
//   res.send('Hello World! Blog of js')
// })

// app.get('/blog/into-to-py', (req, res) => {
//   res.send('Hello World! Blog of py')
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})