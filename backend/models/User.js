import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String, required:true},
    email: {type: String,required:true},
    password: {type: String, required: true},

    savedPlaces: [{
     name: String,
     address: String,
     city: String,
     country: String,
     type: String,
     url: String
    },],

    searchHistory: [{
        city: String,
        searchedAt: {type: Date, default: Date.now}
        
    }],
},{timestamps:true});

export default mongoose.model("user",userSchema);