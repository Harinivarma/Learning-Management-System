const Review =
require("../models/Review");

const createReview =
async (req, res) => {

try {

const review =
await Review.create({

  student:
  req.user.id,

  course:
  req.body.courseId,

  rating:
  req.body.rating,

  comment:
  req.body.comment

});

res.status(201)
.json(review);

} catch (error) {

console.log(error);

res.status(500).json({
  message:
  "Review Failed"
});

}

};

const getCourseReviews =
async (req, res) => {

try {

const reviews =
await Review.find({

  course:
  req.params.courseId

})
.populate(
"student",
"name"
);

res.json(reviews);

} catch (error) {

console.log(error);

res.status(500).json({
  message: error.message
});

}

};

module.exports = {
createReview,
getCourseReviews
};