import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function MyCourses() {

  const [courses, setCourses] =
    useState([]);

  const navigate =
    useNavigate();

  useEffect(() => {

    fetchCourses();

  }, []);

  const fetchCourses =
  async () => {

    try {

      const token =
      localStorage.getItem("token");

      const response =
      await api.get(

        "/enrollments/my-courses",

        {
          headers: {
            Authorization:
            `Bearer ${token}`
          }
        }

      );

      setCourses(
        response.data
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div>

      <h1>
        My Courses
      </h1>

      {

        courses
        .filter(
          (item) =>
          item.course
        )
        .map(
          (item) => (

            <div
              key={item._id}
            >

              <h3>

                {
                  item.course.title
                }

              </h3>

              <p>

                {
                  item.course.description
                }

              </p>

              <button

                onClick={() =>
                  navigate(
                    `/course/${item.course._id}`
                  )
                }

              >

                Open Course

              </button>

              <hr />

            </div>

          )
        )

      }

    </div>

  );

}

export default MyCourses;