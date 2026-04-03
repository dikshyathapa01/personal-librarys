import prisma from './../utils/prisma-client.js';

//advance prisma queries 
//include singular query in getallbooks api
const printData=async()=>{
const books=await prisma.books.findMany({

    include:{
        Genres:true,
        include:{
         Books:true
        }
    }
})
console.log(books)
}
//sample output format
// {
//     title:"String"
//     pages:5
//     published_date:new Date()
// genre:{
//name:"Genre name"}
//     BooksAuthors:{
//         Authors:{
//             name:"Name",
//             bio:"Bio of authors"
//         }
//     }
// }
printData();
//find book which is published after year 2015,genre:horror,total pages:greater that 300
//example of multiple where condition with 
//to check less than or greater than we have lte and gte
const books=prisma.books.findMany({
where:{
    OR:[
        {published_date:
            {
        gte:new Date(2015)
        }
    },{
   Genre:{
    name:"horror"
   }
},{
   pages:{
    lte:300
 } 
}
],
//     published_date:{
//         gte:new Date(2015)
//     },
//    Genre:{
//     name:"horror"
//    },
//    pages:{
//     lte:300
//    }
// }
//})
AND:[
    {
        cover_image:{
            not:null
        }
    },
    {
        title:{
            include:"hello"
        }
    }
]
}
})