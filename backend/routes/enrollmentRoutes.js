const express =
require("express");

const router =
express.Router();

const {
createEnrollment,
checkEnrollment,
getMyCourses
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

router.get(
"/check/:courseId",
protect,
checkEnrollment
);

router.get(
"/my-courses",
protect,
getMyCourses
);

module.exports =
router;
