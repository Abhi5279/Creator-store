import Product from "../models/Product.js";

export const getSellerAnalytics = async (req, res) => {
  try {
    const products = await Product.find({ user: req.user._id });

    const sold = products.filter((p) => p.isSold).length;
    const unsold = products.length - sold;

    const totalRevenue = products
      .filter((p) => p.isSold)
      .reduce((sum, p) => sum + p.price, 0);

    const totalPotential = products.reduce((s, p) => s + p.price, 0);

    const salesHistory = products.map((p) => ({
      title: p.title,
      sales: p.salesCount,
      revenue: p.salesCount * p.price,
    }));

    return res.json({
      products,
      sold,
      unsold,
      totalRevenue,
      totalPotential,
      salesHistory,
    });

  } catch (err) {
    res.status(500).json({ message: "Analytics error", error: err.message });
  }
};
