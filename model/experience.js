const { default: mongoose, collection} = require("mongoose");

let experienceModel  = mongoose.Schema({
    name: String,
    location: String,
    category: String,
    cost: Number,
    status: String,
    notes: String, 
    image: String

},
{
    collection: "experiences"

});
module.export = mongoose.model('Experience', experienceModel);