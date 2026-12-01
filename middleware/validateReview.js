

const {listingSchema ,reviewSchema} = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");

module.exports.ValidateReview = (req,res,next) =>{
    let {error} = reviewSchema.validate(req.body);
       
        if(error){
            let errMsg = error.details.map((e)=> e.message).join(",");
            throw new ExpressError(400, errMsg);
        }else{
            next();
        }
}