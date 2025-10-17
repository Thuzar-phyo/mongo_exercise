const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Post = require('./blog/Post');
const expressEjsLayouts = require('express-ejs-layouts');


app.set("views", "./views")
app.set("view engine", "ejs");
app.set("layout","layout/default")

app.use(express.static("public"));
app.use(expressEjsLayouts)
app.use(express.urlencoded({extended:true}))

//database connection
let dbUrl = 'mongodb+srv://Thuzar:thuzarmogo@cluster0.wtg7det.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
mongoose.connect(dbUrl).then(() => {
  console.log("db is connected....")
  app.listen(3000, () => {
  console.log("server is running....")
})
}).catch((e) => {
  console.log(e)
})


app.get("/", async (req, res) => {
  let posts = await Post.find()
  res.render("home",{posts})
})

//post create ui
app.get("/post/create", (req, res) => {
  res.render("create")
})

//post create process
app.post("/post/create", async (req, res) => {
  let { image, title, description, price } = req.body
  let post = new Post({
    image,
    title,
    description,
    price
  })
  await post.save()
  res.redirect("/")
})

//post delete process
app.get("/post/delete/:id", async (req, res) => {
  let id = req.params.id
  await Post.findByIdAndDelete(id)
  res.redirect('/')

})

//post details
app.get("/post/details/:id", async(req, res) => {
  let id = req.params.id
  let post = await Post.findById(id)
  res.render("details",{post})
})

//post update
app.get("/post/update/:id", async (req, res) => {
  let id = req.params.id
  let post = await Post.findById(id)
  res.render("update", {post})
})

//post update process
app.post("/post/update/:id", async (req, res) => {
  const id = req.params.id
  let { image, title, description, price } = req.body
  await Post.findByIdAndUpdate(id, { image, title, description, price })
  res.redirect("/")
})

