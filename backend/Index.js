/*Server Initialize and Setup before uploading Product*/
const express = require ("express");
const cors = require("cors");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const passport = require("passport");

const ConnectDb = require('../backend/config/databaseconnection');
const Adminrouter = require("./Routes/AdminRoutes");
const UserRouter = require("./Routes/UserFrontendRoute");


//ENVIRONMENT SETUP
dotenv.config();



//SERVER CREATION 

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(passport.initialize());

//DATABASE CONNECTION
ConnectDb();

//ADMIN UPLOAD PRODUCT CATEGORICALLY

app.use("",Adminrouter);

//BANNER FETCH
app.use("",UserRouter);

// START THE SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port http://localhost:${PORT}`));