let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model

let experience = require('../model/experience');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const Experiencelist = await experience.find();
        console.log = (Experiencelist);

        res.render('experience/list',{
            title:'My Bucket List',
            Experiencelist:Experiencelist
        });
    }
    catch(err) 
    {
        console.error(err);
        res.render('Experience/list',{
            error:'Error on Server'
        })
    }
});

/* Create/Add Operation */

/* Get Operation */
router.get('/add', async(removeEventListener,res,next)=>{
    try{
        res.render('experience/add',{
            title: 'Add Experience'
        });

    }
    catch(err)
    {
        console.error(err);
        res.render('Experience/list',{
            error:'Error on Server'
        })
    }
});
/* Post Operation */
router.post('/add', async(removeEventListener,res,next)=>{
    try{
        let newExperience = Experience({
            "name":req.body.Name,
            "location":req.body.Location,
            "category": req.body.Category,
            "cost": req.body.Cost,
            "status": req.body.Status,
            "notes": req.body.Notes,
            "image": req.body.Image,

        });
        Experience.create(newExperience).then(()=>{
            res.redirect('/experiences')

        });

    }
    catch(err){
        console.error(err);
        res.render('Experience/list',{
            error:'Error on Server'
        })
    }
});

/* Update Operation */

/* Get Operation */
router.get('/edit/:id', async(removeEventListener,res,next)=>{
    try{
        const id = req.params.id;
        const experienceToEdit = await Experience.findById(id);
        res.render('Experience/edit',{
        title: 'Edit Experience',
        Experience: experienceToEdit

        });
    }
    catch(err){
        console.error(err);
        res.render('Experience/list',{
            error:'Error on Server'
        })
    }
});


/* Post Operation */
router.post('/edit/:id', async(removeEventListener,res,next)=>{
    try{
        let id = req.params.id;
        let updatedExperience = Experience({
            "_id":id,
            "name":req.body.name,
            "location":req.body.location,
            "category": req.body.category,
            "cost": req.body.cost,
            "status": req.body.status,
            "notes": req.body.notes,
            "image": req.body.image,


        });
        Experience.findByIdAndUpdate(id,updatedExperience).then(()=>{
            res.redirect('/experiences')
        })
    }
    catch(err){
        console.error(err);
        res.render('Experience/list',{
            error:'Error on Server'
        })
    }
});

/* Delete Operation */

/* Get Operation */
router.get('/delete/:id', async(removeEventListener,res,next)=>{
    try{
        let id = req.params.id;
        Experience.deleteOne({_id:id}).then(()=>{
            res.redirect('/experiences')
        })

    }
    catch(err){
        console.error(err);
        res.render('Experience/list',{
            error:'Error on Server'
        })
    }
});

module.exports = router;

