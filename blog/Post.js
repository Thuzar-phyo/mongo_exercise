//schema = datatype // management
// models = CRUD OR DATABASE


const mongoose = require('mongoose')
const PostSchema = mongoose.Schema({

  image: {
    type: String,
    required: false
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: String,
    required: true
  }
}, { timestamps: true })

const Post = mongoose.model('Post', PostSchema)
module.exports = Post