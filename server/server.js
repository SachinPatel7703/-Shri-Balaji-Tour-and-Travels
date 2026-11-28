const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Booking Schema
const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, default: "" },
    phone: { type: String, required: true },
    destination: { type: String, required: true },
    travelDate: { type: String, required: true },
    persons: { type: Number, required: true, min: 1, max: 50 },
    message: { type: String, default: "" }
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

// Home Route
app.get("/", (req, res) => {
  res.send("Shri Balaji Tour & Travels Backend is Running!");
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend is working",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected"
  });
});

// Tours API
app.get("/api/tours", (req, res) => {
  res.json([
    "Varanasi",
    "Jaipur",
    "Manali",
    "Goa",
    "Agra",
    "Udaipur",
    "Shimla",
    "Kerala",
    "Delhi",
    "Rishikesh",
    "Darjeeling",
    "Leh Ladakh",
    "Amritsar",
    "Ooty",
    "Andaman Islands"
  ]);
});

// Create Booking
app.post("/api/bookings", async (req, res) => {
  try {
    const { name, email, phone, destination, message } = req.body;

    const travelDate = req.body.travelDate || req.body.date;
    const persons = Number(req.body.persons || req.body.passengers);

    if (!name || !phone || !destination || !travelDate || !persons) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required booking details."
      });
    }

    if (!Number.isInteger(persons) || persons < 1 || persons > 50) {
      return res.status(400).json({
        success: false,
        message: "Persons must be between 1 and 50."
      });
    }

    const booking = new Booking({
      name,
      email,
      phone,
      destination,
      travelDate,
      persons,
      message
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: "Booking submitted successfully!",
      booking
    });
  } catch (error) {
    console.error("Booking Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to submit booking."
    });
  }
});

// Get All Bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error("Fetch Bookings Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch bookings."
    });
  }
});

// MongoDB Connection
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in .env file");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(
        `Shri Balaji Tour & Travels backend running at http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
}

startServer();