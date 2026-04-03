import prisma from '../utils/prisma-client.js';
import {updateProfile} from "../utils/upload.js"


export const createBook = async (req, res) => {
    const { title, pages, publishedDate, Blurb,genresId,authorsId} = req.body;
if(!title||!pages||!publishedDate||! Blurb||!genresId||!authorsId){
return res.status(400).json({error:'all fields are required'});
}
// console.log(typeof(authorsId));
// console.log(authorsId);
const authorIds=JSON.parse(authorsId);
try{
       const file=req.files?.cover_image;
       const allowedMimes= ["image/jpeg", "image/png", "image/gif"];
  const fileUri= await updateProfile(file,allowedMimes,res); 
  if(!fileUri){
    throw new Error(fileUri);
  }
  let book,booksAuthors;
  //prisma transaction
  await prisma.$transaction(async(prisma)=>{
  book = await prisma.books.create({
      data: {
        title,
        pages:Number(pages),
         published_date: new Date(publishedDate),
        Blurb,
        cover_image:fileUri,
        genresId:Number(genresId)
      }
    });
    //take authorsIds in array
booksAuthors=await prisma.booksAuthors.createMany({
  data:authorIds.map(authorsId=>({
    authorsId,
    booksId:book.id
    }))
});
  });
//prisma.$transaction{
//code
//}
  res.status(201).json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not create book" });
  }
}

//author delete garda author kasari handle garne 
export const getBooks = async (req, res) => {
  try {
    const books = await prisma.books.findMany();
    res.json(books);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch books" });
  }
};

export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await prisma.books.findUnique({
      where: { id: parseInt(id) },
      include: {
        Genre: true,
        BooksAuthors: {
          include: {
            Authors: true,
          },
        },
      },
    });

    if (!book) return res.status(404).json({ error: "Book not found" });

    res.json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch book" });
  }
};
export const deleteBook=async(req,res)=>{
  try{
    await prisma.$transaction(async(prisma)=>{
    await prisma.booksAuthors.deleteMany({
      where:{booksId:Number(req.params.id)}
    });
    await prisma.books.delete({
      where:{id:parseInt(req.params.id)},
    });
  })
    res.json({message:"Books deleted"});
  }catch(error){
console.error(error);
res.status(500).json({error:"Could not delete books"});
  }
}

//post,put patch ko lagi matra body ma pathauna parxa 