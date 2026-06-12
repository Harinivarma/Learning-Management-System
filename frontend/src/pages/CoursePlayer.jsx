import { useEffect, useState } from "react";
import api from "../services/api";
import LessonPlayer from "./LessonPlayer";

function CoursePlayer() {

const [lessons, setLessons] =
useState([]);

const [completedLessons,
setCompletedLessons] =
useState([]);

const [selectedVideo,
setSelectedVideo] =
useState("");

const [progress,
setProgress] =
useState(0);

useEffect(() => {


fetchLessons();
fetchProgress();


}, []);

const fetchLessons =
async () => {


try {

  const response =
  await api.get(
    "/lessons/section/6a23f567fb4bdd259afab657"
  );

  setLessons(
    response.data
  );

} catch (error) {

  console.log(error);

}


};

const fetchProgress =
async () => {


try {

  const token =
  localStorage.getItem(
    "token"
  );

  const response =
  await api.get(

    "/progress/my-progress",

    {
      headers: {
        Authorization:
        `Bearer ${token}`
      }
    }

  );

  const completed =
  response.data.map(
    (item) => item.lesson
  );

  setCompletedLessons(
    completed
  );

} catch (error) {

  console.log(error);

}


};

const markComplete =
async (lessonId) => {

try {

  const token =
  localStorage.getItem(
    "token"
  );

  await api.post(

    "/progress/complete",

    {
      lessonId
    },

    {
      headers: {
        Authorization:
        `Bearer ${token}`
      }
    }

  );

  alert(
    "Lesson Completed"
  );

  fetchProgress();

} catch (error) {

  console.log(error);

}


};

useEffect(() => {


const total =
lessons.length;

const completed =
completedLessons.length;

const percentage =
total === 0
? 0
: Math.round(
    (completed / total) * 100
  );

setProgress(
  percentage
);


}, [
lessons,
completedLessons
]);

return (


<div>

  <h2>
    Java Basics
  </h2>

  <h3>
    Progress:
    {progress}%
  </h3>

  {
    lessons.map(
      (lesson) => (

        <div
          key={lesson._id}
        >

          <button
            onClick={() =>
              setSelectedVideo(
                lesson.videoUrl
              )
            }
          >
            {lesson.title}
          </button>

          {

            completedLessons.includes(
              lesson._id
            )

            ?

            (
              <span>
                ✓ Completed
              </span>
            )

            :

            (
              <button
                onClick={() =>
                  markComplete(
                    lesson._id
                  )
                }
              >
                Mark Complete
              </button>
            )

          }

          <br />
          <br />

        </div>

      )
    )
  }

  {

    selectedVideo &&

    <LessonPlayer
      videoUrl={
        selectedVideo
      }
    />

  }

</div>


);

}

export default CoursePlayer;
