// index.js
const app = require("./app"); // Import the app setup
const PORT = process.env.PORT || 5000;
const pool = require("./database/db.js"); 

// Test DB connection (Optional)
pool.connect().then(() => console.log("Database connected!!"));
// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
