const mongoose = require("mongoose");

const enrollmentSchema =
new mongoose.Schema({

    student:{
        type:
        mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true
    },

    course:{
        type:
        mongoose.Schema.Types.ObjectId,

        ref:"Course",

        required:true
    },

    paymentStatus:{
        type:String,
        default:"pending"
    }

},{
    timestamps:true
});

module.exports =
mongoose.model(
"Enrollment",
enrollmentSchema
);