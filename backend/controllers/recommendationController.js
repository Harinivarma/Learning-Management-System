const Enrollment =
require("../models/Enrollment");

const Course =
require("../models/Course");

const getRecommendations =
async (req, res) => {

  try {

    const enrollments =
    await Enrollment.find({

      student:
      req.user.id

    }).populate("course");

    const categories =
    enrollments
    .filter(
      (e) => e.course
    )
    .map(
      (e) =>
      e.course.category
    );

    const enrolledCourseIds =
    enrollments
    .filter(
      (e) => e.course
    )
    .map(
      (e) =>
      e.course._id
    );

    const recommendations =
    await Course.find({

      category: {
        $in:
        categories
      },

      _id: {
        $nin:
        enrolledCourseIds
      }

    });

    res.json(
      recommendations
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
      "Failed"
    });

  }

};

module.exports = {
  getRecommendations
};