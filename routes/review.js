const express = require("express");
const router = express.Router({ mergeParams: true });
const reviewsController = require("../controllers/review.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { isLoggedIn } = require("../middleware.js");

const validateReview = (req, res, next) => {
  if (!req.body.review) {
    throw new ExpressError(400, "Invalid review data");
  }

  const { rating, comment } = req.body.review;

  if (!rating || !comment) {
    throw new ExpressError(400, "Please provide a rating and comment");
  }

  if (Number(rating) < 1 || Number(rating) > 5) {
    throw new ExpressError(400, "Rating must be between 1 and 5");
  }

  next();
};

router.post("/", isLoggedIn, validateReview, wrapAsync(reviewsController.createReview));
router.delete("/:reviewId", isLoggedIn, wrapAsync(reviewsController.destroyReview));

module.exports = router;
