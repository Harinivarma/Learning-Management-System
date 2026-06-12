function LessonPlayer({ videoUrl }) {

  return (

    <div>

      <video
        width="700"
        controls
      >

        <source
          src={videoUrl}
          type="video/mp4"
        />

      </video>

    </div>

  );

}

export default LessonPlayer;