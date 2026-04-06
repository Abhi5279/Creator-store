import User from "../models/User.js";

export const addCredits = async (req, res) => {
  try {
    const userId = req.user._id;
    const { credits } = req.body;

    if (!credits || credits <= 0) {
      return res.status(400).json({ message: "Invalid credits" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.credits += credits;
    await user.save();

    res.json({
      message: "Credits added successfully",
      credits: user.credits,
    });
  } catch (err) {
    console.log("Add Credits Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
