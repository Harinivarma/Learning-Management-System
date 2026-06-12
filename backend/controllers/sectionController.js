const Section =
require("../models/Section");

const createSection =
async(req,res)=>{

    try{

        const section =
        await Section.create({

            title:
            req.body.title,

            course:
            req.body.courseId

        });

        res.status(201)
           .json(section);

    }catch(error){

        res.status(500)
        .json(error);

    }
};

module.exports = {
createSection
};