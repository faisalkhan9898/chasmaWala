const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
exports.getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add review to product
// @route   POST /api/reviews/product/:productId
exports.addProductReview = async (req, res) => {
  try {
    const { rating, title, comment, userName } = req.body;
    const product = await Product.findById(req.params.productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const review = await Review.create({
      product: product._id,
      user: req.user ? req.user._id : undefined,
      userName: userName || (req.user ? req.user.name : 'Eyewear Enthusiast'),
      rating: Number(rating) || 5,
      title: title || 'Great Quality Frames',
      comment,
      verifiedPurchase: true
    });

    // Update product rating
    const allReviews = await Review.find({ product: product._id });
    const avgRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;

    product.ratings = {
      average: parseFloat(avgRating.toFixed(1)),
      count: allReviews.length
    };
    await product.save();

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete review (Admin)
// @route   DELETE /api/reviews/:id
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    const productId = review.product;
    await Review.deleteOne({ _id: review._id });

    // Recalculate product rating
    const allReviews = await Review.find({ product: productId });
    const product = await Product.findById(productId);
    if (product) {
      if (allReviews.length > 0) {
        const avg = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;
        product.ratings = { average: parseFloat(avg.toFixed(1)), count: allReviews.length };
      } else {
        product.ratings = { average: 5.0, count: 0 };
      }
      await product.save();
    }

    res.json({ message: 'Review removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
