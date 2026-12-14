const express = require("express");
const cors = require("cors");
const Razorpay = require("razorpay");
const crypto = require("crypto");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

// Product prices are controlled by the backend.
// The browser cannot choose the amount to charge.
const products = {
  smartphone: { name: "Smartphone", price: 15000 },
  laptop: { name: "Laptop", price: 50000 },
  headphones: { name: "Headphones", price: 2000 },
  smartwatch: { name: "Smart Watch", price: 3500 },
  speaker: { name: "Bluetooth Speaker", price: 2500 },
  keyboard: { name: "Keyboard", price: 1800 },
  mouse: { name: "Gaming Mouse", price: 1200 },
  tablet: { name: "Tablet", price: 22000 },
  camera: { name: "Camera", price: 45000 },
  powerbank: { name: "Power Bank", price: 1500 }
};

let razorpay = null;

if (keyId && keySecret) {
  razorpay = new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });
} else {
  console.warn(
    "Razorpay credentials are missing. Payment features are disabled."
  );
}

// Send the public Key ID to the frontend.
// Never send the Key Secret to the browser.
app.get("/razorpay-key", (req, res) => {
  if (!razorpay) {
    return res.status(503).json({
      message: "Payment is not configured on the server."
    });
  }

  res.json({ key: keyId });
});

// Create a Razorpay order using backend product prices.
app.post("/create-order", async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(503).json({
        message: "Payment is not configured. Please try again later."
      });
    }

    const items = req.body.items;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty."
      });
    }

    let totalAmount = 0;

    for (const item of items) {
      const product = products[item.id];

      if (!product) {
        return res.status(400).json({
          message: "Invalid product in cart."
        });
      }

      totalAmount += product.price;
    }

    const order = await razorpay.orders.create({
      amount: totalAmount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    });

    res.json(order);
  } catch (error) {
    console.error("Create order error:", error);

    res.status(500).json({
      message: "Unable to create payment order."
    });
  }
});

// Verify the Razorpay payment signature.
app.post("/verify-payment", (req, res) => {
  try {
    if (!razorpay) {
      return res.status(503).json({
        message: "Payment is not configured."
      });
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing payment verification details."
      });
    }

    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const receivedBuffer = Buffer.from(razorpay_signature, "hex");
    const generatedBuffer = Buffer.from(generatedSignature, "hex");

    const isValid =
      receivedBuffer.length === generatedBuffer.length &&
      crypto.timingSafeEqual(receivedBuffer, generatedBuffer);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed."
      });
    }

    res.json({
      success: true,
      message: "Payment verified successfully."
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to verify payment."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
