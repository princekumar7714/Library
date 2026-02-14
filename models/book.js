import mongoose from "mongoose";
const bookSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
        trim:true,
    },
    author: {
        type: String,
        required : true
    },
    price:{
        type:Number,
        required : true
    },
    description : String,

}, {timestamps : true});

const BookModel = mongoose.model('Book', bookSchema);
export default BookModel;