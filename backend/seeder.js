require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Coupon = require('./models/Coupon');
const Review = require('./models/Review');
const Banner = require('./models/Banner');
const { products, coupons, banners } = require('./data/seedData');

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chashmawala');
    console.log('[Seeder] Connected to MongoDB');

    // Clear existing
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Coupon.deleteMany();
    await Review.deleteMany();
    await Banner.deleteMany();

    // Create Admin and Customer Users
    const adminUser = await User.create({
      name: 'Aditya Oberoi (Admin)',
      email: 'admin@chashmawala.com',
      password: 'admin123',
      phone: '+91 98765 43210',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      addresses: [
        {
          fullName: 'Aditya Oberoi',
          phone: '+91 98765 43210',
          street: 'Penthouse 42, Oberoi Sky City',
          apartment: 'Western Express Highway, Borivali East',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400066',
          isDefault: true
        }
      ]
    });

    const customerUser = await User.create({
      name: 'Rohan Sharma',
      email: 'customer@chashmawala.com',
      password: 'customer123',
      phone: '+91 91234 56789',
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      addresses: [
        {
          fullName: 'Rohan Sharma',
          phone: '+91 91234 56789',
          street: 'Flat 304, Green Glen Heights',
          apartment: 'Outer Ring Road, Bellandur',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560103',
          isDefault: true
        }
      ],
      savedPrescriptions: [
        {
          title: 'Daily Computer & Reading',
          od_sph: '-1.25',
          od_cyl: '-0.50',
          od_axis: '90',
          od_add: '+0.75',
          os_sph: '-1.50',
          os_cyl: '-0.25',
          os_axis: '85',
          os_add: '+0.75',
          pd: '63',
          notes: 'Tested at Eye Q Super Specialty Hospital'
        }
      ]
    });

    console.log(`[Seeder] Created Admin: admin@chashmawala.com / admin123`);
    console.log(`[Seeder] Created Customer: customer@chashmawala.com / customer123`);

    // Insert Products with slug
    const formattedProducts = products.map((p) => {
      const slug = (p.title + '-' + p.sku)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      return { ...p, slug };
    });

    const createdProducts = await Product.insertMany(formattedProducts);
    console.log(`[Seeder] Inserted ${createdProducts.length} luxury products`);

    // Add to customer's wishlist
    customerUser.wishlist.push(createdProducts[0]._id, createdProducts[1]._id);
    await customerUser.save();

    // Insert Coupons & Banners
    await Coupon.insertMany(coupons);
    console.log(`[Seeder] Inserted ${coupons.length} promo coupons`);

    await Banner.insertMany(banners);
    console.log(`[Seeder] Inserted ${banners.length} promotional banners`);

    // Insert Sample Reviews
    const sampleReviews = [
      {
        product: createdProducts[0]._id,
        user: customerUser._id,
        userName: 'Vikram Sengupta',
        rating: 5,
        title: 'Remarkable craftsmanship and weightless feel',
        comment: 'The Riviera Aviator exceeded my expectations. The titanium finish is silky and the polarized clarity is right up there with my €400 designer sunglasses. Highly recommended!',
        verifiedPurchase: true,
        helpfulCount: 14
      },
      {
        product: createdProducts[0]._id,
        userName: 'Ananya Mehra',
        rating: 5,
        title: 'Luxurious packaging and perfect fit',
        comment: 'Received within 48 hours in gorgeous leather case with microfiber cloth and certificate. Stunning look!',
        verifiedPurchase: true,
        helpfulCount: 8
      },
      {
        product: createdProducts[1]._id,
        user: customerUser._id,
        userName: 'Rohan Sharma',
        rating: 5,
        title: 'Best prescription glasses I have owned',
        comment: 'Selected single vision anti-reflective lenses. My power is -1.50 with astigmatism. Optics are pin-sharp and the acetate tortoise looks exceptionally classy in boardroom meetings.',
        verifiedPurchase: true,
        helpfulCount: 22
      },
      {
        product: createdProducts[3]._id,
        userName: 'Pooja Kashyap (Software Architect)',
        rating: 5,
        title: 'Zero eye fatigue after 10hr coding sessions',
        comment: 'The blue light filter really works. No yellow tint distortion on my color-calibrated screen. Total game changer.',
        verifiedPurchase: true,
        helpfulCount: 31
      }
    ];

    await Review.insertMany(sampleReviews);
    console.log(`[Seeder] Inserted sample reviews`);

    // Insert Sample Orders
    const sampleOrder = await Order.create({
      orderNumber: 'CW-2026-882194',
      user: customerUser._id,
      customerInfo: {
        fullName: 'Rohan Sharma',
        email: 'customer@chashmawala.com',
        phone: '+91 91234 56789'
      },
      shippingAddress: {
        fullName: 'Rohan Sharma',
        phone: '+91 91234 56789',
        street: 'Flat 304, Green Glen Heights',
        apartment: 'Outer Ring Road, Bellandur',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560103',
        country: 'India'
      },
      orderItems: [
        {
          product: createdProducts[1]._id,
          title: createdProducts[1].title,
          brand: createdProducts[1].brand,
          image: createdProducts[1].images[0],
          color: { name: 'Vintage Havana Tortoise', hex: '#5C381E' },
          price: createdProducts[1].basePrice,
          quantity: 1,
          lensOption: {
            id: 'single_vision_antiglare',
            name: 'Single Vision Anti-Glare Pro',
            price: 1299,
            description: 'Precision German anti-reflective scratch-resistant lenses'
          },
          prescription: {
            type: 'manual',
            od_sph: '-1.25',
            od_cyl: '-0.50',
            od_axis: '90',
            os_sph: '-1.50',
            os_cyl: '-0.25',
            os_axis: '85',
            pd: '63'
          }
        }
      ],
      paymentMethod: 'upi',
      pricing: {
        itemsPrice: 3299,
        lensPriceTotal: 1299,
        discountPrice: 500,
        shippingPrice: 0,
        taxPrice: 492,
        totalPrice: 4098
      },
      couponApplied: { code: 'FIRSTBUY', discountAmount: 500 },
      isPaid: true,
      paidAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      orderStatus: 'Shipped',
      trackingNumber: 'BD-88219401IN',
      courierPartner: 'BlueDart Luxury Express',
      statusTimeline: [
        { status: 'Confirmed', note: 'Order registered and payment received via UPI', timestamp: new Date(Date.now() - 48 * 3600 * 1000) },
        { status: 'Lab - Lens Fitting', note: 'Custom German lenses calibrated and fitted by master optician', timestamp: new Date(Date.now() - 36 * 3600 * 1000) },
        { status: 'Quality Check', note: 'Passed 14-point optical laser alignment inspection', timestamp: new Date(Date.now() - 20 * 3600 * 1000) },
        { status: 'Shipped', note: 'Dispatched via BlueDart Luxury Express. Tracking: BD-88219401IN', timestamp: new Date(Date.now() - 8 * 3600 * 1000) }
      ]
    });

    console.log(`[Seeder] Inserted sample order: ${sampleOrder.orderNumber}`);
    console.log('--- SEEDING COMPLETED SUCCESSFULLY ---');
    process.exit();
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    process.exit(1);
  }
};

importData();
