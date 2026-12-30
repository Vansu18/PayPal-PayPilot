import { Router, Request, Response } from 'express';
import { SEEDED_PRODUCTS } from '../data/products.js';

const router = Router();

// GET all products with optional category, search, and sort filters
router.get('/', (req: Request, res: Response) => {
  const { category, search, minPrice, maxPrice, sort } = req.query;

  let filtered = [...SEEDED_PRODUCTS];

  if (category && typeof category === 'string' && category !== 'All') {
    filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search && typeof search === 'string') {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.summary.toLowerCase().includes(term) ||
        p.tags.some((t) => t.toLowerCase().includes(term))
    );
  }

  if (minPrice && !isNaN(Number(minPrice))) {
    filtered = filtered.filter((p) => p.price >= Number(minPrice));
  }

  if (maxPrice && !isNaN(Number(maxPrice))) {
    filtered = filtered.filter((p) => p.price <= Number(maxPrice));
  }

  if (sort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'value') {
    filtered.sort((a, b) => b.valueScore - a.valueScore);
  }

  res.json({
    products: filtered,
    total: filtered.length,
    categories: ['Developer Gear', 'Audio & Sound', 'Ergonomics', 'Smart Productivity'],
  });
});

// GET single product by ID
router.get('/:id', (req: Request, res: Response) => {
  const paramId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const product = SEEDED_PRODUCTS.find((p) => p.id === paramId);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  res.json({ product });
});

export default router;
