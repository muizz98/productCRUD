// Initialize the Express server
const express = require('express');
const server = express();

// Middleware to parse JSON requests
server.use(express.json());

// Define my port
const PORT = 30005;

// Start the server
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

/* Define a simple route for testing
server.get('/', (req, res) => {
  res.send('Hello, World!');
});

server.get('/api/status', (req, res) => {
    const status = 'API creation successful';
    const message = 'Welcome to my API!';
  res.json({ status: status, message: message });
});
*/

//define my in-memory storage
const products = [];


// Define a route to create a new product
server.post('/api/products', (req, res) => {
  const { name, price, description, size, color, quality, quantity, model, weight, dimension, location} = req.body;

  if (!name || !price || !description) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  else {
    const newProduct = { 
      id: Date.now().toString(),
      name, price, description, size, color, quality, quantity, model, weight, dimension, location};
    
      products.push(newProduct);

      res.status(201).json({
        message: 'Product created successfully',
        product: newProduct,
      });
  }
});

// Define a route to get all products
server.get('/api/products', (req, res) => {
  res.status(200).json(products);
});
  

// Define a product by ID
server.get('/api/products/:id', (req, res) => {
  const product = products.find(
    (p) => p.id === req.params.id
  );

  if (!product) {
    return res.status(404).json({
      error: 'Product not found',
    });
  }

  res.status(200).json(product);
});


// Update a product by ID
server.put('/api/products/:id', (req, res) => {
  const product = products.find(
    (p) => p.id === req.params.id
  );
  
  if (!product) {
    return res.status(404).json({ 
      error: 'Product not found' 
    });
  } 

  //Object.assign(product, req.body);
  // Update the product with the new data

  const { name, price, description, size, 
    color, quality, quantity, model, 
    weight, dimension, location, } = req.body;

    if(name) product.name = name;
    if(price) product.price = price;
    if(description) product.description = description;
    if(size) product.size = size;
    if(color) product.color = color;
    if(quality) product.quality = quality;
    if(quantity) product.quantity = quantity;
    if(model) product.model = model;
    if(weight) product.weight = weight;
    if(dimension) product.dimension = dimension;
    if(location) product.location = location;

  
  res.status(200).json({
    message: 'Product updated successfully',
    product,
  });
});

// Delete a product
server.delete('/api/products/:id', (req, res) => {
  const productIndex = products.findIndex(
    (p) => p.id === req.params.id
  );

  if (productIndex === -1) {
    return res.status(404).json({
      error: 'Product not found'
    });
  }

  products.splice(productIndex, 1);

  res.status(200).json({
    message: 'Product deleted successfully',
  });
});