let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model

let experience = require('../model/experience');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const Experiencelist = await experience.find();
        console.log(Experiencelist);

        res.render('experience/list',{
            title:'My Bucket List',
            Experiencelist:Experiencelist
        });
    }
    catch(err) 
    {
        console.error(err);
        next(err);
        
    }
});

/* Create/Add Operation */

/* Get Operation */
router.get('/add', async(req,res,next)=>{
    try{
        res.render('experience/add',{
            title: 'Add Experience'
        });

    }
    catch(err)
    {
        console.error(err);
        next(err);
    }
});
/* Post Operation */
router.post('/add', async(req,res,next)=>{
    try{
        let newExperience = experience({
            "name":req.body.Name,
            "location":req.body.Location,
            "category": req.body.Category,
            "cost": req.body.Cost,
            "status": req.body.Status,
            "notes": req.body.Notes,
            "image": req.body.Image,

        });
        experience.create(newExperience).then(()=>{
            res.redirect('/experiences')

        });

    }
    catch(err){
        console.error(err);
        next(err);
    }
});

/* Update Operation */

/* Get Operation */
router.get('/edit/:id', async(req,res,next)=>{
    try{
        const id = req.params.id;
        const experienceToEdit = await experience.findById(id);
        res.render('experience/edit',{
        title: 'Edit Experience',
        experience: experienceToEdit

        });
    }
    catch(err){
        console.error(err);
        next(err);
    }
});


/* Post Operation */
router.post('/edit/:id', async(req,res,next)=>{
    try{
        let id = req.params.id;
        let updatedExperience = experience({
            "_id":id,
            "name":req.body.name,
            "location":req.body.location,
            "category": req.body.category,
            "cost": req.body.cost,
            "status": req.body.status,
            "notes": req.body.notes,
            "image": req.body.image,


        });
        experience.findByIdAndUpdate(id,updatedExperience).then(()=>{
            res.redirect('/experiences')
        })
    }
    catch(err){
        console.error(err);
        next(err);
    }
});

/* Delete Operation */

/* Get Operation */
router.get('/delete/:id', async(req,res,next)=>{
    try{
        let id = req.params.id;
        experience.deleteOne({_id:id}).then(()=>{
            res.redirect('/experiences')
        })

    }
    catch(err){
        console.error(err);
        next(err);
    }
});

module.exports = router;

