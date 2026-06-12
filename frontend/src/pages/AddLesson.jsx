import { useState } from "react";
import api from "../services/api";

function AddLesson({ sectionId }) {

  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [video, setVideo] = useState(null);

  const addLesson = async () => {

    try {

      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("title", title);
      formData.append("duration", duration);
      formData.append("sectionId", sectionId);
      formData.append("video", video);

      await api.post(
        "/lessons/create",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Lesson Added Successfully");

      setTitle("");
      setDuration("");
      setVideo(null);

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to add lesson"
      );
    }
  };

  return (
    <div>

      <h3>Add Lesson</h3>

      <input
        type="text"
        placeholder="Lesson Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="file"
        accept="video/*"
        onChange={(e) => setVideo(e.target.files[0])}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <br /><br />

      <button onClick={addLesson}>
        Upload Lesson
      </button>

    </div>
  );
}

export default AddLesson;