const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Routes
app.use("/api/auth", require("./routes/auth").router);
app.use("/api/company-bookings", require("./routes/companyBookings"));
app.use("/api/company-reports", require("./routes/companyReports"));
app.use("/api/report-download", require("./routes/reportDownload"));
app.use("/api/job-applications", require("./routes/jobApplications"));
app.use("/api/contact-messages", require("./routes/contactMessages"));
app.use("/api/equipments", require("./routes/equipments"));
app.use("/api/calendar-events", require("./routes/calendarEvents"));
app.use("/api/blogs", require("./routes/blogs"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
