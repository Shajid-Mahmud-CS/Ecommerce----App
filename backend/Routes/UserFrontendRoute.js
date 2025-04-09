const express = require ("express");
const multer = require("multer");
const passport = require("passport");
const { GetFirstBanner, GetPopularProduct,GetSecondBanner, GetLatestProduct, GetAddidasBanner, GetPumaBanner, GetNikeBanner } = require("../controllers/BannerFetch");
const { GetCategoryProduct, GetSingleProductInfo } = require("../controllers/UserProductFetch");
const { UserRegistrationUpload } = require("../controllers/UserRegistrationDataUp");
const { UserLoginToApp } = require("../controllers/UserLogin");
const { UploadOrderToDb } = require("../controllers/UserOrderProduct");
const {  ProductStokUpdater } = require("../controllers/ProductStokUpdate");
const { UserOrderListFetch } = require("../controllers/OrderListfetch");
const { cancelOrder } = require("../controllers/OrderCanceling");
const { addComments, getComments, reactComments } = require("../controllers/CommentController");
const { UserLikeProduct, UserFetchReact } = require("../controllers/ProductReact");
const { cancelCart } = require("../controllers/CartCanceling");
const { UploadCartToDb } = require("../controllers/UserCartUpload");
const { UserCartListFetch } = require("../controllers/UserCartFetch");


const UserRouter = express.Router();

const upload = multer({dest: "uploads/"});

//GET HOME FIRST BANNER
UserRouter.get("/firstbanner",GetFirstBanner);

//GET POPULAR PRODUCT
UserRouter.get("/popularproduct",GetPopularProduct);

//Get LATEST PRODUCT
UserRouter.get("/latestproduct",GetLatestProduct);

//GET CATEGORICAL BANNERS
UserRouter.get("/addidasbanner",GetAddidasBanner);
UserRouter.get("/pumabanner",GetPumaBanner);
UserRouter.get("/nikebanner",GetNikeBanner);

//GET CATEGORICAL PRODUCT 
UserRouter.get("/:brandproduct",GetCategoryProduct);

//GET NEW COLLECTION BANNER
UserRouter.get("/newbanner",GetSecondBanner);

//GET SINGLE PRODUCT INFORMATION
UserRouter.get("/productinfo/:category/:productid", GetSingleProductInfo);

//USER AUTHENTICATION REGISTRATION ROUTE

UserRouter.post("/Registration",upload.single("image"),UserRegistrationUpload);

//USER AUTHENTICATE LOGIN 

UserRouter.post("/Auth/Login", UserLoginToApp);

//USER PLACING ORDER:

UserRouter.post("/orderplace",UploadOrderToDb);

//UPDATE PRODUCT STOK:

UserRouter.put("/updatestock/:productid/:category",ProductStokUpdater);

//USER ORDER LIST FETCH:
UserRouter.get("/orderlistfetch/:userid",UserOrderListFetch);

//USER DELETE OR CANCELING ORDER:

UserRouter.delete("/deleteorder/:_id", cancelOrder);

//POST COMMENT:
UserRouter.post("/addcomment/:productid", addComments);
//GET COMMENTS
UserRouter.get("/getcomment/:productid", getComments);
//REACT COMMENTS
UserRouter.post("/reactcomment/:productid", reactComments);

//PRODUCT REACTION FROM USER
UserRouter.post("/reactproduct/:productid/:userid", UserLikeProduct);

//PRODUCT REACTION FETCH FROM DB :
UserRouter.get("/getreactproduct/:productid/:userid", UserFetchReact);

//USER UPLOAD CART
UserRouter.post("/cartplace",UploadCartToDb);


//USER REMOVE CART:
UserRouter.delete("/deletecart/:_id",cancelCart);

//USER FETCH CART
UserRouter.get("/cartfetch/:userid",UserCartListFetch);




module.exports = UserRouter;


