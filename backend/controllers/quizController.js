const generateQuiz =
async (req, res) => {

  try {

    const { notes } =
    req.body;

    const quiz = [

      {
        question:
        "What is Java?",

        options: [
          "Programming Language",
          "Database",
          "Operating System",
          "Browser"
        ],

        answer:
        "Programming Language",

        explanation:
        "Java is a programming language."
      },

      {
        question:
        "What executes Java programs?",

        options: [
          "JVM",
          "JDK",
          "Compiler",
          "Database"
        ],

        answer:
        "JVM",

        explanation:
        "JVM executes Java bytecode."
      },

      {
        question:
        "What is JDK used for?",

        options: [
          "Development",
          "Gaming",
          "Networking",
          "Storage"
        ],

        answer:
        "Development",

        explanation:
        "JDK provides development tools."
      }

    ];

    res.json({
      notes,
      quiz
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
      "Quiz Generation Failed"
    });

  }

};

module.exports = {
  generateQuiz
};