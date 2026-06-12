import api from "../services/api";

function BuyCourse() {

  const buyCourse = async () => {

    try {

      const { data } = await api.post(
        "/payment/create-order",
        {
          amount: 999
        }
      );

      console.log(data);

      const options = {

        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: data.amount,

        currency: data.currency,

        name: "EduLearn",

        description: "Java Course",

        order_id: data.id,

        handler: async function (response) {

          alert("Payment Successful");

          console.log(response);

          const token =
            localStorage.getItem("token");

          await api.post(
            "/enrollments/create",
            {
              courseId:
                "61aef564b08c9abd6d6b88b9"
            },
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

          alert("Course Unlocked");

        }
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.open();

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div>

      <h1>Java Course</h1>

      <h2>₹999</h2>

      <button onClick={buyCourse}>
        Buy Now
      </button>

    </div>
  );
}

export default BuyCourse;