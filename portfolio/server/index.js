// server/index.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── MongoDB Connection ────────────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/portfolio", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err.message));

// ─── Mongoose Schemas ──────────────────────────────────────────────────────────
const projectSchema = new mongoose.Schema({
  number:      { type: String, required: true },
  title:       { type: String, required: true },
  description: { type: String, required: true },
  date:        { type: String, required: true },
  stack:       [String],
  github:      { type: String, default: "" },
  live:        { type: String, default: "" },
});

const certSchema = new mongoose.Schema({
  title:  { type: String, required: true },
  date:   { type: String, required: true },
  icon:   { type: String, default: "🏆" },
  issuer: { type: String, default: "Oracle" },
});

const messageSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true },
  message:   { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Project = mongoose.model("Project", projectSchema);
const Cert    = mongoose.model("Cert",    certSchema);
const Message = mongoose.model("Message", messageSchema);

// ─── Seed Data ─────────────────────────────────────────────────────────────────
async function seedDatabase() {
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany([
      {
        number: "01",
        title: "AI-Based Credit Card Fraud Detection System",
        description:
          "A machine learning system to detect fraudulent financial transactions. Built end-to-end with data preprocessing, feature engineering, and model training using Logistic Regression and Random Forest. Evaluated using precision, recall, and confusion matrix metrics.",
        date: "January 2026",
        stack: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
        github: "https://github.com/poojithasree2",
      },
      {
        number: "02",
        title: "Scalable Microservices E-Commerce Platform",
        description:
          "Microservices architecture for managing users, products, and orders. Implemented REST APIs with a React frontend, containerized using Docker, and deployed on AWS for scalable, cloud-native application delivery.",
        date: "November 2025",
        stack: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "AWS"],
        github: "https://github.com/poojithasree2",
      },
      {
        number: "03",
        title: "Transaction Management GUI",
        description:
          "A banking transaction simulation system with a full graphical interface. Supports account creation, deposits, withdrawals, and account listing. Implements OOP principles including inheritance for different account types.",
        date: "October 2025",
        stack: ["Java", "JavaFX", "Eclipse", "OOP"],
        github: "https://github.com/poojithasree2",
      },
    ]);
    console.log("🌱 Projects seeded");
  }

  const certCount = await Cert.countDocuments();
  if (certCount === 0) {
    await Cert.insertMany([
      { title: "Oracle Cloud Infrastructure 2025 DevOps Professional", date: "October 2025",   icon: "🏆", issuer: "Oracle" },
      { title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate", date: "July 2025",  icon: "🤖", issuer: "Oracle" },
      { title: "Oracle Cloud Infrastructure 2025 Foundations Associate",    date: "August 2025", icon: "☁️", issuer: "Oracle" },
      { title: "Multicloud Network Associate",                               date: "September 2025", icon: "🌐", issuer: "Aviatrix" },
      { title: "Generative AI Virtual Internship",                           date: "July 2025",   icon: "✨", issuer: "AICTE" },
    ]);
    console.log("🌱 Certifications seeded");
  }
}

seedDatabase();

// ─── API Routes ────────────────────────────────────────────────────────────────

// GET all projects
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ number: 1 });
    res.json({ success: true, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single project
app.get("/api/projects/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET all certifications
app.get("/api/certs", async (req, res) => {
  try {
    const certs = await Cert.find();
    res.json({ success: true, data: certs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST contact message
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }
    const newMessage = await Message.create({ name, email, message });
    res.status(201).json({ success: true, data: newMessage });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── Serve React Build in Production ──────────────────────────────────────────
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/build")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/build", "index.html"));
  });
}

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
