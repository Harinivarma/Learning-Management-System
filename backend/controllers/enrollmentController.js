const Enrollment =
require("../models/Enrollment");

const createEnrollment =
async (req, res) => {

try {

const enrollment =
await Enrollment.create({

  student:
  req.user.id,

  course:
  req.body.courseId,

  paymentStatus:
  "success"

});

res.status(201)
   .json(enrollment);


} catch (error) {


console.log(error);

res.status(500).json({
  message:
  "Enrollment Failed"
});


}
};

const checkEnrollment =
async (req, res) => {

try {

const enrollment =
await Enrollment.findOne({

  student:
  req.user.id,

  course:
  req.params.courseId

});

if (enrollment) {

  return res.json({
    enrolled: true
  });

}

return res.json({
  enrolled: false
});


} catch (error) {

console.log(error);

res.status(500).json({
  message:
  "Server Error"
});


}
};

const getMyCourses =
async (req, res) => {

try {


const enrollments =
await Enrollment.find({

  student:
  req.user.id

})
.populate("course");

res.json(
  enrollments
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
createEnrollment,
checkEnrollment,
getMyCourses
};
