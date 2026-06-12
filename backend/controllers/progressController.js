const Progress =
require("../models/Progress");

const Lesson =
require("../models/Lesson");

const markComplete =
async (req, res) => {

  try {

    const existing =
    await Progress.findOne({

      student:
      req.user.id,

      lesson:
      req.body.lessonId

    });

    if (existing) {

      return res.json({
        message:
        "Already Completed"
      });

    }

    const progress =
    await Progress.create({

      student:
      req.user.id,

      lesson:
      req.body.lessonId,

      completed: true

    });

    res.status(201).json(
      progress
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
      "Failed"
    });

  }

};

const getMyProgress =
async (req, res) => {

  try {

    const progress =
    await Progress.find({

      student:
      req.user.id

    });

    res.json(progress);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
      "Failed"
    });

  }

};

const getProgressPercentage =
async (req, res) => {

  try {

    const totalLessons =
    await Lesson.countDocuments();

    const completedLessons =
    await Progress.countDocuments({

      student:
      req.user.id,

      completed: true

    });

    const percentage =

      totalLessons === 0

      ? 0

      : Math.round(

          (completedLessons /
          totalLessons) * 100

        );

    res.json({

      totalLessons,

      completedLessons,

      percentage

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
      "Failed"
    });

  }

};

const getLastLesson =
async (req, res) => {

  try {

    const progress =
    await Progress.find({

      student:
      req.user.id

    });

    const completedIds =
    progress.map(
      (p) => p.lesson
    );

    const lesson =
    await Lesson.findOne({

      _id: {
        $nin:
        completedIds
      }

    });

    res.json(
      lesson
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

  markComplete,

  getMyProgress,

  getProgressPercentage,

  getLastLesson

};