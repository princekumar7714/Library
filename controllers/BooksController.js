import { Model, model } from "mongoose";
import BookModel from "../models/book.js"
class BookController {
    static getAllBooks = async (req , res ) =>{
        try {
            console.log("Books are Listed Here ..")
            const Allbooks = await BookModel.find();
            if(Allbooks.length === 0 ){
                console.log("No book found")
            }
            console.log(Allbooks)
            res.render('index.ejs' , {title: 'My book store', books: Allbooks});
        } catch (error) {
         console.log(error.message)   
        }
    }; 
    

   static AddBooks = async (req, res) => {
  try {
    

    const { title, author, price, description } = req.body;

    

    await BookModel.create({
      title,
      author,
      price,
      description,
    });

    console.log("✅ Book inserted");

    res.redirect("/");
  } catch (error) {
    console.error("❌ Insert error:", error.message);
    res.status(500).send("Insert failed");
  }
};
    static editBook = async (req , res ) =>{
        try {
            const result = await BookModel.findById(req.params.id);
            const id = req.params.id;
            console.log( " Edit view and book id: ", id);
            console.log(result)
            res.render('edits.ejs', { "title" : "Edit Book"   ,  book:result})
        } catch (error) {
            console.log(error)
            
        }

    };
    static updateBook = async (req , res ) =>{
       try {
        const result = await BookModel.findByIdAndUpdate(req.params.id, req.body)
        console.log( "updated books : " , result);
      
       } catch (error) {    
        console.log(error)
       }
       res.redirect('/');
    };
    static DeleteBook = async (req , res ) => {
        console.log("Delete Book : ", req.params.id)
        try {
            const deleteBook = await BookModel.findByIdAndDelete(req.params.id);
            console.log("deleted Book :", deleteBook)
            res.redirect('/');
        } catch (error) {
            console.log(error.message)
        }
       
    };
    // get single book by id 
    static getSingleBook = async(req , res) =>{
        const id = await req.params.id;
        try {
            const singleBook = await BookModel.findById(id);
            res.render('singlebook.ejs', {"title" : "Single Book" ,   book:singleBook})
        } catch (error) {
            console.log(error.message)
        }
    }

};

export default BookController;