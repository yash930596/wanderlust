const express = require("express");
const router = express.Router();
const listingsController = require("../controllers/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { isLoggedIn, isOwner } = require("../middleware.js");

const validateListing = (req, res, next) => {
  if (!req.body.listing) {
    throw new ExpressError(400, "Invalid listing data");
  }

  const { title, description, image, price, location, country } = req.body.listing;

  if (
    !title ||
    !description ||
    !image?.url ||
    price === undefined ||
    price === "" ||
    !location ||
    !country
  ) {
    throw new ExpressError(400, "Please fill all required listing fields");
  }

  if (Number(price) < 0) {
    throw new ExpressError(400, "Price must be a positive number");
  }

  next();
};

router.get("/", wrapAsync(listingsController.index));
router.get("/new", isLoggedIn, listingsController.renderNewForm);
router.post("/", isLoggedIn, validateListing, wrapAsync(listingsController.createListing));
router.get("/:id/edit", isLoggedIn, wrapAsync(isOwner), wrapAsync(listingsController.renderEditForm));
router.put("/:id", isLoggedIn, wrapAsync(isOwner), validateListing, wrapAsync(listingsController.updateListing));
router.delete("/:id", isLoggedIn, wrapAsync(isOwner), wrapAsync(listingsController.destroyListing));
router.get("/:id", wrapAsync(listingsController.showListing));

module.exports = router;
