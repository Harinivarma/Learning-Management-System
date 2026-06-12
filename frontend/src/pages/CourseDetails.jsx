import { useEffect, useState } from "react";
import api from "../services/api";

function CourseDetails() {

  const id =
    "6a23f0aa2ce51575d72cb506";

  const [course, setCourse] =
    useState(null);

  const [content, setContent] =
    useState([]);

  const [selectedVideo,
    setSelectedVideo] =
    useState("");

  const [progress,
    setProgress] =
    useState(0);

  const [nextLesson,
    setNextLesson] =
    useState(null);

  const [reviews,
    setReviews] =
    useState([]);

  useEffect(() => {

    fetchCourse();
    fetchContent();
    fetchProgress();
    fetchNextLesson();
    fetchReviews();

  }, []);

  const fetchCourse =
    async () => {

      try {

        const response =
          await api.get(
            `/courses/${id}`
          );

        setCourse(
          response.data
        );

      } catch (error) {

        console.log(
          "Course Error:",
          error
        );

      }

    };

  const fetchContent =
    async () => {

      try {

        const response =
          await api.get(
            `/courses/content/${id}`
          );

        setContent(
          response.data
        );

      } catch (error) {

        console.log(
          "Content Error:",
          error
        );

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

        setProgress(
          response.data.percentage
        );

      } catch (error) {

        console.log(
          "Progress Error:",
          error
        );

      }

    };

  const fetchNextLesson =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await api.get(

            "/progress/continue",

            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }

          );

        setNextLesson(
          response.data
        );

      } catch (error) {

        console.log(
          "Continue Learning Error:",
          error
        );

      }

    };

  const fetchReviews =
    async () => {

      try {

        const response =
          await api.get(
            `/reviews/course/${id}`
          );

        setReviews(
          response.data
        );

      } catch (error) {

        console.log(
          "Review Error:",
          error
        );

      }

    };

  if (!course) {

    return (
      <p>Loading...</p>
    );

  }

  return (

    <div>

      <h1>
        {course.title}
      </h1>

      <p>
        {course.description}
      </p>

      <p>
        Category:
        {course.category}
      </p>

      <p>
        Price:
        ₹{course.price}
      </p>

      <h2>
        Progress:
        {progress}%
      </h2>

      {

        nextLesson && (

          <button

            onClick={() =>
              setSelectedVideo(
                nextLesson.videoUrl
              )
            }

          >

            Continue Learning

          </button>

        )

      }

      <hr />

      <h2>
        Course Content
      </h2>

      {

        content.length > 0 ?

          content.map(

            (item) => (

              <div
                key={
                  item.section._id
                }
              >

                <h3>
                  {
                    item.section.title
                  }
                </h3>

                {

                  item.lessons.length > 0 ?

                    item.lessons.map(

                      (lesson) => (

                        <div
                          key={
                            lesson._id
                          }
                        >

                          <button

                            onClick={() =>
                              setSelectedVideo(
                                lesson.videoUrl
                              )
                            }

                          >

                            ▶ {lesson.title}

                          </button>

                        </div>

                      )

                    )

                    :

                    <p>
                      No Lessons
                    </p>

                }

                <hr />

              </div>

            )

          )

          :

          <p>
            No Course Content Found
          </p>

      }

      {

        selectedVideo && (

          <div>

            <h2>
              Video Player
            </h2>

            <video
              width="700"
              controls
            >

              <source
                src={selectedVideo}
                type="video/mp4"
              />

            </video>

          </div>

        )

      }

      <hr />

      <h2>
        Course Reviews
      </h2>

      {

        reviews.length > 0 ?

          reviews.map(

            (review) => (

              <div
                key={
                  review._id
                }
              >

                <p>
                  ⭐ {review.rating}/5
                </p>

                <p>
                  {review.comment}
                </p>

                <p>
                  By:
                  {
                    review.student.name
                  }
                </p>

                <hr />

              </div>

            )

          )

          :

          <p>
            No Reviews Yet
          </p>

      }

    </div>

  );

}

export default CourseDetails;