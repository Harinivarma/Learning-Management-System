import { useState } from "react";
import api from "../services/api";

function QuizGenerator() {

  const [notes, setNotes] =
    useState("");

  const [quiz, setQuiz] =
    useState([]);

  const [selectedAnswers,
    setSelectedAnswers] =
    useState({});

  const [showResult,
    setShowResult] =
    useState({});

  const generateQuiz =
  async () => {

    try {

      const response =
      await api.post(
        "/quiz/generate",
        {
          notes
        }
      );

      setQuiz(
        response.data.quiz
      );

      setSelectedAnswers({});
      setShowResult({});

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div>

      <h1>
        Quiz Generator
      </h1>

      <textarea
        rows="8"
        cols="50"
        placeholder="Enter Notes"
        value={notes}
        onChange={(e) =>
          setNotes(e.target.value)
        }
      />

      <br />
      <br />

      <button
        onClick={generateQuiz}
      >
        Generate Quiz
      </button>

      <hr />

      {

        quiz.map((q, index) => (

          <div
            key={index}
          >

            <h3>
              Q{index + 1}. {q.question}
            </h3>

            {

              q.options.map((option, i) => (

                <div
                  key={i}
                >

                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    onChange={() =>

                      setSelectedAnswers({

                        ...selectedAnswers,

                        [index]:
                        option

                      })

                    }
                  />

                  <label>
                    {option}
                  </label>

                </div>

              ))

            }

            <br />

            <button

              onClick={() =>

                setShowResult({

                  ...showResult,

                  [index]:
                  true

                })

              }

            >

              Submit Answer

            </button>

            {

              showResult[index] && (

                <div>

                  <h4>

                    {

                      selectedAnswers[index]
                      ===
                      q.answer

                      ?

                      "✅ Correct"

                      :

                      "❌ Wrong"

                    }

                  </h4>

                  <p>

                    <b>
                      Correct Answer:
                    </b>

                    {" "}
                    {q.answer}

                  </p>

                  <p>

                    <b>
                      Explanation:
                    </b>

                    {" "}
                    {q.explanation}

                  </p>

                </div>

              )

            }

            <hr />

          </div>

        ))

      }

    </div>

  );

}

export default QuizGenerator;