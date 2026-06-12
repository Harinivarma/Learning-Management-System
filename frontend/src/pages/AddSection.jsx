import { useState } from "react";
import api from "../services/api";

function AddSection({ courseId }) {

  const [title, setTitle] = useState("");

  const addSection = async () => {

    try {

      await api.post(
        "/sections/create",
        {
          title,
          courseId
        }
      );

      alert("Section Added");

      setTitle("");

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div>

      <h2>Add Section</h2>

      <input
        type="text"
        placeholder="Section Name"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <button
        onClick={addSection}
      >
        Add Section
      </button>

    </div>
  );
}

export default AddSection;