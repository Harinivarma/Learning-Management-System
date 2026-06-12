const Course = require("../models/Course");
const Section = require("../models/Section");
const Lesson = require("../models/Lesson");

const createCourse = async (req, res) => {

    const {
        title,
        description,
        category,
        price,
        thumbnail
    } = req.body;

    const course = await Course.create({
        title,
        description,
        category,
        price,
        thumbnail,
        instructor: req.user.id
    });

    res.status(201).json(course);
};

const getCourses = async (req, res) => {

    const courses = await Course.find()
        .populate(
            "instructor",
            "name email"
        );

    res.json(courses);
};

const getCourseById = async (req, res) => {

    const course = await Course.findById(
        req.params.id
    );

    if (!course) {

        return res.status(404).json({
            message: "Course Not Found"
        });
    }

    res.json(course);
};

const getCourseContent = async (req, res) => {

    try {

        const sections =
        await Section.find({

            course:
            req.params.courseId

        });

        const result = [];

        for (const section of sections) {

            const lessons =
            await Lesson.find({

                section:
                section._id

            });

            result.push({

                section,
                lessons

            });
        }

        res.json(result);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message:
            "Failed"
        });
    }
};

const updateCourse = async (req, res) => {

    const course = await Course.findById(
        req.params.id
    );

    if (!course) {

        return res.status(404).json({
            message: "Not Found"
        });
    }

    if (
        course.instructor.toString() !==
        req.user.id
    ) {

        return res.status(403).json({
            message: "Unauthorized"
        });
    }

    const updated = await Course.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updated);
};

const deleteCourse = async (req, res) => {

    const course = await Course.findById(
        req.params.id
    );

    if (!course) {

        return res.status(404).json({
            message: "Course Not Found"
        });
    }

    if (
        course.instructor.toString() !==
        req.user.id
    ) {

        return res.status(403).json({
            message: "Unauthorized"
        });
    }

    await course.deleteOne();

    res.json({
        message: "Course Deleted"
    });
};

module.exports = {
    createCourse,
    getCourses,
    getCourseById,
    getCourseContent,
    updateCourse,
    deleteCourse
};