const Product = require('../models/Product');

// @desc    Fetch all products with filtering, search & sorting
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      gender,
      brand,
      frameShape,
      frameMaterial,
      minPrice,
      maxPrice,
      lensType,
      badge,
      sort,
      page = 1,
      limit = 24
    } = req.query;

    const query = {};

    // Text search in title, brand, description, shape
    if (search && search.trim() !== '') {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { brand: regex },
        { frameShape: regex },
        { category: regex },
        { description: regex }
      ];
    }

    // Category filter
    if (category && category !== 'all') {
      const categories = category.split(',');
      query.category = { $in: categories };
    }

    // Gender filter
    if (gender && gender !== 'all') {
      const genders = gender.split(',');
      query.gender = { $in: genders };
    }

    // Brand filter
    if (brand && brand !== 'all') {
      const brands = brand.split(',');
      query.brand = { $in: brands };
    }

    // Frame Shape filter
    if (frameShape && frameShape !== 'all') {
      const shapes = frameShape.split(',');
      query.frameShape = { $in: shapes };
    }

    // Frame Material filter
    if (frameMaterial && frameMaterial !== 'all') {
      const materials = frameMaterial.split(',');
      query.frameMaterial = { $in: materials };
    }

    // Price range
    if (minPrice || maxPrice) {
      query.basePrice = {};
      if (minPrice) query.basePrice.$gte = Number(minPrice);
      if (maxPrice) query.basePrice.$lte = Number(maxPrice);
    }

    // Lens type availability
    if (lensType && lensType !== 'all') {
      if (lensType === 'blue_cut') query['lensOptionsAvailable.zeroPowerBlueCut'] = true;
      if (lensType === 'progressive') query['lensOptionsAvailable.progressive'] = true;
      if (lensType === 'polarized') query['lensOptionsAvailable.polarized'] = true;
      if (lensType === 'photochromic') query['lensOptionsAvailable.photochromic'] = true;
    }

    // Badge filter
    if (badge && badge !== 'all') {
      query.badge = badge;
    }

    // Sorting
    let sortOption = { createdAt: -1 }; // default newest
    if (sort === 'price_asc') sortOption = { basePrice: 1 };
    else if (sort === 'price_desc') sortOption = { basePrice: -1 };
    else if (sort === 'rating') sortOption = { 'ratings.average': -1, 'ratings.count': -1 };
    else if (sort === 'popularity') sortOption = { isBestSeller: -1, 'ratings.count': -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.json({
      products,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single product by slug or id
// @route   GET /api/products/:slugOrId
exports.getProductBySlugOrId = async (req, res) => {
  try {
    const { slugOrId } = req.params;
    let product;

    if (slugOrId.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(slugOrId);
    }
    
    if (!product) {
      product = await Product.findOne({ slug: slugOrId });
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Fetch related products
    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id }
    }).limit(4);

    res.json({ product, related });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get homepage collections (Featured, Bestsellers, New Arrivals, Trending)
// @route   GET /api/products/collections/home
exports.getHomeCollections = async (req, res) => {
  try {
    const [bestsellers, newArrivals, trending, sunglasses, eyeglasses] = await Promise.all([
      Product.find({ isBestSeller: true }).limit(8),
      Product.find({ isNewArrival: true }).sort({ createdAt: -1 }).limit(8),
      Product.find({ isTrending: true }).limit(8),
      Product.find({ category: 'sunglasses' }).limit(8),
      Product.find({ category: 'eyeglasses' }).limit(8),
    ]);

    res.json({
      bestsellers,
      newArrivals,
      trending,
      sunglasses,
      eyeglasses
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get available filter values & aggregations
// @route   GET /api/products/filters/meta
exports.getFilterMeta = async (req, res) => {
  try {
    const [brands, shapes, materials, categories] = await Promise.all([
      Product.distinct('brand'),
      Product.distinct('frameShape'),
      Product.distinct('frameMaterial'),
      Product.distinct('category')
    ]);

    const maxPriceDoc = await Product.findOne().sort({ basePrice: -1 });
    const minPriceDoc = await Product.findOne().sort({ basePrice: 1 });

    res.json({
      brands,
      shapes,
      materials,
      categories,
      minPrice: minPriceDoc ? minPriceDoc.basePrice : 500,
      maxPrice: maxPriceDoc ? maxPriceDoc.basePrice : 15000,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create product (Admin)
// @route   POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const {
      title,
      brand,
      sku,
      description,
      shortDescription,
      category,
      gender,
      frameShape,
      frameMaterial,
      frameType,
      frameDimensions,
      weight,
      colors,
      images,
      basePrice,
      originalPrice,
      stock,
      badge,
      lensOptionsAvailable,
      features,
      isFeatured,
      isBestSeller,
      isNewArrival,
      isTrending
    } = req.body;

    const slug = (title + '-' + (sku || Date.now().toString()))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const product = new Product({
      title,
      slug,
      brand,
      sku: sku || `CW-${Date.now().toString().slice(-6)}`,
      description,
      shortDescription: shortDescription || description.slice(0, 140),
      category,
      gender,
      frameShape,
      frameMaterial,
      frameType: frameType || 'full_rim',
      frameDimensions: frameDimensions || { lensWidth: 52, bridgeWidth: 18, templeLength: 145, frameWidth: 138, lensHeight: 44 },
      weight: weight || '22 grams',
      colors: colors || [{ name: 'Classic Black', hex: '#111111', images: images || [] }],
      images: images || [],
      basePrice: Number(basePrice),
      originalPrice: Number(originalPrice || basePrice),
      stock: Number(stock !== undefined ? stock : 50),
      inStock: Number(stock) > 0,
      badge: badge || '',
      lensOptionsAvailable: lensOptionsAvailable || { singleVision: true, zeroPowerBlueCut: true, antiGlare: true, progressive: true, polarized: true, photochromic: true },
      features: features || ['UV400 Protection', 'Handcrafted Acetate', 'Anti-Scratch Coating', 'Precision Hinges'],
      isFeatured: !!isFeatured,
      isBestSeller: !!isBestSeller,
      isNewArrival: !!isNewArrival,
      isTrending: !!isTrending
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update product (Admin)
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    Object.assign(product, req.body);
    if (req.body.stock !== undefined) {
      product.inStock = Number(req.body.stock) > 0;
    }

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product (Admin)
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
