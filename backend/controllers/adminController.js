const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Banner = require('../models/Banner');

// @desc    Get dashboard metrics & analytics
// @route   GET /api/admin/dashboard
exports.getDashboardStats = async (req, res) => {
  try {
    const [totalProducts, totalOrders, totalCustomers, lowStockProducts, recentOrders] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Product.find({ stock: { $lte: 10 } }).select('title brand stock basePrice images'),
      Order.find().sort({ createdAt: -1 }).limit(8).populate('user', 'name email')
    ]);

    // Calculate total revenue and monthly stats
    const allOrders = await Order.find({ orderStatus: { $ne: 'Cancelled' } });
    const totalRevenue = allOrders.reduce((sum, order) => sum + (order.pricing?.totalPrice || 0), 0);

    // Category breakdown
    const categoryAgg = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    // Order status breakdown
    const statusAgg = await Order.aggregate([
      { $group: { _id: '$orderStatus', count: { $sum: 1 } } }
    ]);

    res.json({
      totalRevenue,
      totalOrders,
      totalProducts,
      totalCustomers,
      lowStockCount: lowStockProducts.length,
      lowStockProducts,
      recentOrders,
      categoryBreakdown: categoryAgg,
      statusBreakdown: statusAgg
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all customers with order counts
// @route   GET /api/admin/customers
exports.getCustomersList = async (req, res) => {
  try {
    const users = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
    
    // Attach order count
    const usersWithOrders = await Promise.all(
      users.map(async (u) => {
        const orderCount = await Order.countDocuments({ user: u._id });
        const orders = await Order.find({ user: u._id }).select('pricing.totalPrice createdAt');
        const spent = orders.reduce((sum, o) => sum + (o.pricing?.totalPrice || 0), 0);
        return {
          ...u.toObject(),
          orderCount,
          totalSpent: spent
        };
      })
    );

    res.json(usersWithOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get banners
// @route   GET /api/admin/banners
exports.getBanners = async (req, res) => {
  try {
    const banners = await Banner.find().sort({ position: 1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create banner
// @route   POST /api/admin/banners
exports.createBanner = async (req, res) => {
  try {
    const banner = await Banner.create(req.body);
    res.status(201).json(banner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update banner
// @route   PUT /api/admin/banners/:id
exports.updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(banner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete banner
// @route   DELETE /api/admin/banners/:id
exports.deleteBanner = async (req, res) => {
  try {
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: 'Banner removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
