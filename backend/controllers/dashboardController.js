const Course =
require("../models/Course");

const Enrollment =
require("../models/Enrollment");

const Review =
require("../models/Review");

const getDashboard =
async (req, res) => {

try {

const courses =
await Course.find({

  instructor:
  req.user.id

});

const courseIds =
courses.map(
(c) => c._id
);

const enrollments =
await Enrollment.find({

  course: {
    $in:
    courseIds
  }

});

const reviews =
await Review.find({

  course: {
    $in:
    courseIds
  }

});

const totalCourses =
courses.length;

const totalStudents =
enrollments.length;

const totalRevenue =
enrollments.length * 999;

let averageRating = 0;

if (
reviews.length > 0
) {

averageRating =

reviews.reduce(

(sum, review) =>

sum + review.rating,

0

)

/

reviews.length;

}

res.json({

  totalCourses,

  totalStudents,

  totalRevenue,

  averageRating:
  averageRating.toFixed(1)

});

} catch (error) {

console.log(error);

res.status(500).json({
  message:
  "Failed"
});

}

};

module.exports = {
getDashboard
};