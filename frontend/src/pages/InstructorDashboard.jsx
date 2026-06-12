import { useEffect, useState } from "react";
import api from "../services/api";

function InstructorDashboard() {

  const [dashboard, setDashboard] =
    useState(null);

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard =
  async () => {

    try {

      const token =
      localStorage.getItem("token");

      const response =
      await api.get(
        "/dashboard",
        {
          headers: {
            Authorization:
            `Bearer ${token}`
          }
        }
      );

      setDashboard(
        response.data
      );

    } catch (error) {

      console.log(error);

    }

  };

  if (!dashboard) {

    return <p>Loading...</p>;

  }

  return (

    <div>

      <h1>
        Instructor Dashboard
      </h1>

      <hr />

      <h2>
        Total Courses:
        {dashboard.totalCourses}
      </h2>

      <h2>
        Total Students:
        {dashboard.totalStudents}
      </h2>

      <h2>
        Total Revenue:
        ₹{dashboard.totalRevenue}
      </h2>

      <h2>
        Average Rating:
        ⭐ {dashboard.averageRating}
      </h2>

    </div>

  );

}

export default InstructorDashboard;