import { useEffect, useState } from "react";
import api from "../services/api";

function CourseList() {

```
const [courses, setCourses] =
useState([]);

useEffect(() => {

    fetchCourses();

}, []);

const fetchCourses =
async () => {

    try {

        const response =
        await api.get(
            "/courses/all"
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

        <h2>All Courses</h2>

        {
            courses.map(course => (

                <div
                    key={course._id}
                >

                    <h3>
                        {course.title}
                    </h3>

                    <p>
                        {course.description}
                    </p>

                    <p>
                        ₹{course.price}
                    </p>

                    <a
                        href={`/course/${course._id}`}
                    >
                        View Course
                    </a>

                    <hr />

                </div>

            ))
        }

    </div>
);
```

}

export default CourseList;
