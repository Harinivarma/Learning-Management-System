const express =
require("express");

const router =
express.Router();

const {
  markComplete,
  getMyProgress,
  getProgressPercentage,
  getLastLesson
}
=
require(
  "../controllers/progressController"
);

const {
  protect
}
=
require(
  "../middleware/authMiddleware"
);

router.post(
  "/complete",
  protect,
  markComplete
);

router.get(
  "/my-progress",
  protect,
  getMyProgress
);

router.get(
  "/percentage",
  protect,
  getProgressPercentage
);

router.get(
  "/continue",
  protect,
  getLastLesson
);

module.exports =
router;