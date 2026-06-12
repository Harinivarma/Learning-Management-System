const express =
require("express");

const router =
express.Router();

const {
createEnrollment
}
=
require(
"../controllers/enrollmentController"
);

const {
protect
}
=
require(
"../middleware/authMiddleware"
);

router.post(
"/create",
protect,
createEnrollment
);

module.exports =
router;