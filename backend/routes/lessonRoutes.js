const express =
require("express");

const router =
express.Router();

const upload =
require("../middleware/upload");

const {
  createLesson,
  getLessonsBySection
}
=
require("../controllers/lessonController");

router.post(
"/create",

upload.single("video"),

createLesson
);
router.get(
  "/section/:sectionId",
  getLessonsBySection
);

module.exports =
router;