const User = require('../models/User')
const bcrypt = require('bcryptjs')
const { StatusCodes } = require('http-status-codes')
const { BadRequestError, UnauthenticatedError } = require('../errors')


// register
const Register = async (req, res) => {
   const user = await User.create({ ...req.body })
   const token = user.createToken()
   res.status(StatusCodes.CREATED).json({
      user: { name: user.name },
      token
   })
}

// login
const Login = async (req, res) => {
   // get request body properties
   const { email, password } = req.body
   // validate inputs
   if (!email || !password) {
      throw new BadRequestError('Please provide Email and Password')
   }
   // find user from database
   const user = await User.findOne({ email })
   // checkin if user exist
   if (!user) {
      throw new UnauthenticatedError(`User does not exist`)
   }
   // checkin for the password
   const comparePassword = await user.comparePassword(password)
   if (!comparePassword) {
      throw new UnauthenticatedError(`Incorrect Password`)
   }
   //creat token
   const token = user.createToken()
   // send response
   res.status(StatusCodes.OK).json({ user: { name: user.name }, token })

}

module.exports = {
   Login,
   Register
}