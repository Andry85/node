const express = require('express')
const app = express()
const port = 3000;

const posts = require('./posts.json');

// Middleware to parse JSON request bodies
app.use(express.json());

// Middleware to parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// Middleware to serve static files from a directory
app.use(express.static('public'));

// POST route that uses JSON middleware
app.post('/api/users', (req, res) => {
  // req.body contains the parsed JSON data
  console.log(req.body);
  res.status(201).json({ message: 'User created', user: req.body });
});



app.get('/', (req, res) => {
  res.send('Hello World!')
});

app.get('/posts', (req, res) => {
  const newPostst = posts.map((post) => {
    const {id, title} = post;
    return {id, title};
  });
  res.send(newPostst);
})

// Route handling query parameters
app.get('/search', (req, res) => {
  // Access query parameters using req.query
  const { q, category } = req.query;
  res.send(`Search query: ${q}, Category: ${category || 'none'}`);
});



app.get('/users/:userId/books/:bookId', (req, res) => {
  res.send(req.params)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})