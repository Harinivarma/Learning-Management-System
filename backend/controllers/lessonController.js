const Lesson = require("../models/Lesson");
const cloudinary = require("../config/cloudinary");

const createLesson = async (req, res) => {

try {


const uploadResult =
  await cloudinary.uploader.upload(
    req.file.path,
    {
      resource_type: "video"
    }
  );

const lesson =
  await Lesson.create({

    title: req.body.title,

    duration: req.body.duration,

    section: req.body.sectionId,

    videoUrl:
      uploadResult.secure_url

  });

res.status(201).json(lesson);


} catch (error) {


console.log(error);

res.status(500).json({
  message: "Lesson Upload Failed"
});


}
};

const getLessonsBySection =
async (req, res) => {

try {


const lessons =
await Lesson.find({

  section:
  req.params.sectionId

});

res.json(lessons);


} catch (error) {

console.log(error);

res.status(500).json({
  message:
  "Failed to Fetch Lessons"
});


}
};

module.exports = {
createLesson,
getLessonsBySection
};
