const Course =
require("../models/Course");

const createCourse =
async(req,res)=>{

    try{

        const course =
        await Course.create({

            title:
            req.body.title,

            description:
            req.body.description,

            category:
            req.body.category,

            price:
            req.body.price,

            thumbnail:
            req.body.thumbnail,

            instructor:
            req.user.id
        });

        res.status(201)
           .json(course);

    }catch(error){

        res.status(500)
           .json(error);

    }
};

module.exports = {
    createCourse
};