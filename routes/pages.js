const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const db = require('../lib/db');

const productService = require('../lib/productService');

router.get('/', async (req, res) => {
  res.render('home', { currentPage: 'home' });
});

router.get('/shop', async (req, res) => {
  const { category, gender } = req.query;
  let products;
  if (category || gender) {
    products = await productService.filterProducts({ category, gender });
  } else {
    products = await productService.getAvailableProducts();
  }
  res.render('shop', { currentPage: 'shop', products });
});

router.get(['/product/:id', '/shop/:slug'], async (req, res) => {
  const identifier = req.params.slug || req.params.id;
  let product = await productService.getProductBySlug(identifier);
  if (!product) {
    product = await productService.getProductById(identifier);
  }
  
  if (!product || !product.available) {
    return res.status(404).render('shop', { currentPage: 'shop', products: await productService.getAvailableProducts(), error: 'Product not found' });
  }

  const relatedProducts = await productService.getRelatedProducts(product, 4);
  
  res.render('product', { currentPage: 'shop', product, relatedProducts });
});

router.get('/book', (req, res) => {
  res.render('book', { currentPage: 'book' });
});

router.get('/about', (req, res) => {
  res.render('about', { currentPage: 'about' });
});

router.get('/visit', (req, res) => {
  res.render('visit', { currentPage: 'visit' });
});

router.get('/admin', async (req, res) => {
  if (req.session.isAdmin) {
    const bookings = await db.getBookings();
    const enquiries = await db.getEnquiries();
    res.render('admin', { currentPage: 'admin', isAdmin: true, bookings, enquiries, error: null });
  } else {
    res.render('admin', { currentPage: 'admin', isAdmin: false, error: null });
  }
});

router.post('/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    res.redirect('/admin');
  } else {
    res.render('admin', { currentPage: 'admin', isAdmin: false, error: 'Invalid password' });
  }
});

router.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;
