const express = require("express");

const router = express.Router();

const {
    createCourse,
    getCourses,
    getCourseById,
    getCourseContent,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

const {
    protect,
    instructorOnly
} = require("../middleware/authMiddleware");

router.post(
    "/create",
    protect,
    instructorOnly,
    createCourse
);

router.get(
    "/all",
    getCourses
);

router.get(
    "/content/:courseId",
    getCourseContent
);

router.get(
    "/:id",
    getCourseById
);

router.put(
    "/:id",
    protect,
    updateCourse
);

router.delete(
    "/:id",
    protect,
    deleteCourse
);

module.exports = router;