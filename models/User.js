const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const userSchema = mongoose.Schema({
   name: {
      type: String,
      required: [true, 'name field is required'],
      minlength: [3, 'Too short']
   },
   email: {
      type: String,
      required: [true, 'email field is required'],
      match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'invalid email format'],
      unique: true
   },
   password: {
      type: String,
      required: [true, 'password field is required'],
      minlength: [6, 'Too short']
   }
})

// mongoose middleWear
userSchema.pre('save', async function () {
   const salt = await bcrypt.genSalt(10)
   this.password = await bcrypt.hash(this.password, salt)
})

// mongoose method to create token
userSchema.methods.createToken = function () {
   return jwt.sign(
      { name: this.name, userID: this._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_LIFETIME })
}

// method to compare userpassword to database pw
userSchema.methods.comparePassword = async function (candidatPassword) {
   return await bcrypt.compare(candidatPassword, this.password)

}
module.exports = mongoose.model('user', userSchema)