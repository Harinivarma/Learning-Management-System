const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const sectionRoutes =
require("./routes/sectionRoutes");
connectDB();
const paymentRoutes =
require("./routes/paymentRoutes");
const app = express();
const enrollmentRoutes =
require("./routes/enrollmentRoutes");
const progressRoutes =
require("./routes/progressRoutes");
const reviewRoutes =
require("./routes/reviewRoutes");
const dashboardRoutes =
require(
"./routes/dashboardRoutes"
);
const recommendationRoutes =
require(
"./routes/recommendationRoutes"
);
const quizRoutes =
require(
"./routes/quizRoutes"
);
app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/lessons", lessonRoutes);
app.use(
"/api/sections",
sectionRoutes
);
app.use(
"/api/enrollments",
enrollmentRoutes
);
app.use(
"/api/progress",
progressRoutes
);
app.use(
"/api/reviews",
reviewRoutes
);
app.use(
"/api/dashboard",
dashboardRoutes
);
app.use(
"/api/recommendations",
recommendationRoutes
);
app.use(
"/api/quiz",
quizRoutes
);
app.get("/", (req, res) => {
res.send("Server Running");
});
app.use(
"/api/payment",
paymentRoutes
);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on ${PORT}`);
});
