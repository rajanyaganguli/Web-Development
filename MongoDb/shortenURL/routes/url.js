const express=require("express");
const {handleGeneralShortNewURL,handleGetAnalytics,handleGetUrlById}=require("../controllers/url");


const router=express.Router();

router.post('/',handleGeneralShortNewURL);

router.get("/analytics/:shortId",handleGetAnalytics);

router.get('/:shortId',handleGetUrlById);

module.exports=router;