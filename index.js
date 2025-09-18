
import express, { json } from "express";
const PORT = 8000;

const app = express()
app.use(json())

app.listen(PORT, ()=> console.log(`server listening on PORT${PORT}`))


let books = [
  { id: 1, title: "Egri csillagok", author: "Gárdonyi Géza", available: 3 },
  { id: 2, title: "Pál utcai fiúk", author: "Molnár Ferenc", available: 2 },
  { id: 3, title: "Tüskevár", author: "Fekete István", available: 4 },
  { id: 4, title: "Harry Potter", author: "J K Rowling", available: 0 }
];


//könyvek kiírása
app.get("/books", (req, res)=>{
    if(books.length == 0){
        return res.status(200).json({msg:"Nincsenek könyvek"})
    }
    res.status(200).json({books})
})

//könyv hozzáadása
app.post("/books", (req, res)=>{
    const { id, title, author, available} = req.body
    const itemIndex = books.findIndex(obj => obj.id == id)
    if( itemIndex ==-1){
        books.push({id, title, author, available})
        
    }

    return res.status(201).json({msg:"Könyv hozzáadva! "}) 


})

//könyv törlése
app.delete("/books/:id", (req,res)=>{
    const { id } = req.params
    const itemIndex = books.findIndex(obj => obj.id == id)
    if (itemIndex ==-1 ){
        return res.status(404).json({msg:"A könyv nem létezik"})
    }

    books = books.filter(obj => obj.id != id)
    res.status(200).json({msg:"Könyv törölve! "})
    
})

//könyvek kölcsönzése
app.patch("/books/borrow/:id", (req,res)=>{
    const {id} = req.params
    const itemIndex = books.findIndex(obj => obj.id == id)
    if(itemIndex ==-1){
        return res.status(404).json({msg:"Nincs ilyen könyv"})
    }else if(books[itemIndex].available==0){
        return res.status(404).json({msg:"Nincs több példány elérhető"})
    }

    res.status(200).json({msg:"Kikölcsönözve:" + books[itemIndex].title})
    res.status(200).json({msg:available})
})
//könyvek visszaadása
app.patch("/books/return/:id", (req,res)=>{
    const { id } = req.params
    const itemIndex = books.findIndex(obj => obj.id == id)
    if(itemIndex ==-1){
        return res.status(404).json({msg:"Nincs ilyen könyv"})
    }else{
        const xd = ++books[itemIndex].available
        return res.status(200).json({msg:"Visszahozva" + books[itemIndex].title + "elérhető: " + xd})
    }


})

//elérhető könyvek kiírása
app.get("/books/avaliable", (req, res)=>{
    const total = books.reduce((acc, obj)=> obj.available* + acc, 0)

     if(total == 0){
        return res.status(404).json({msg:"Jelenleg nincs elérhető könyv"})
    }else{
        return res.status(200).json(books.filter(obj=>obj.available>0))
    }
})



