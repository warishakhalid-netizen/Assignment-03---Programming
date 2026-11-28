let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model

let experience = require('../model/experience');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const Experiencelist = await experience.find();
        res.render('experience/list',{
            title:'My Bucket List',
            Experiencelist:Experiencelist
        });
    }
    catch(err){
        console.log(err);
        res.render('experience/list',{
            error: 'Error on Server'
        });

    }
});

