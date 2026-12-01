const express = require('express')
const app = express()
const http = require('http')
const books = [
    {id: 1, title: "ONE"},
    {id: 2, title: "TWO"},
    {id: 3, title: "THREE"},
    {id: 4, title: "FOUR"},
    {id: 5, title: "FIVE"},
    {id: 6, title: "SIX"},
    {id: 7, title: "SEVENN"},
]




app.get('/books', (req,res) => {
    res.send(books)
})
app.get('/books/:id', (req,res) => {
    const id = req.params.id
    const book = books.find(book => book.id == id)
    res.send(book.title)
})
app.post('/books', (req,res) => {
    if(!req.body.title){
        res.status(404).end()
    }

    const newid = books[books.length()-1].id + 1
    const newbook = {id:newid, title: req.body.title}
    books.push(newbook)
    res.status(200).end(books)

})
app.delete('/books/:id', (req,res) => {
    if(!books.find(book => book.id == req.params.id)){
        res.status(404).end()
    }

    bookid = books.find(book => book.id == req.params.id).id

    books.splice(bookid-1,1)
    res.status(200).end(books)

})


app.listen(5000, () => {

    console.log("server started on port 5000")

})