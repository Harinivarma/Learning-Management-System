const express =
require("express");

const router =
express.Router();

const {
createSection
}
=
require(
"../controllers/sectionController"
);

router.post(
"/create",
createSection
);

module.exports =
router;