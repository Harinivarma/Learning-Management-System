const {
  GoogleGenerativeAI
} =
require(
  "@google/generative-ai"
);

require("dotenv").config();

console.log(
  "API KEY:",
  process.env.GEMINI_API_KEY
    ? "FOUND"
    : "NOT FOUND"
);

const genAI =
new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

async function test() {

  try {

    const model =
    genAI.getGenerativeModel({

      model:
      "gemini-2.0-flash"

    });

    const result =
    await model.generateContent(

      "What is Java?"

    );

    const response =
    result.response.text();

    console.log(
      "SUCCESS:"
    );

    console.log(
      response
    );

  } catch (error) {

    console.log(
      "ERROR STATUS:",
      error.status
    );

    console.log(
      "ERROR MESSAGE:"
    );

    console.log(
      error.message
    );

  }

}

test();