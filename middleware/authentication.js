const { UnauthenticatedError } = require('../errors')
const User = require('../models/User')
const jwt = require('jsonwebtoken')
const authorization = async (req, res, next) => {
   const authHeaders = req.headers.authorization
   if (!authHeaders || !authHeaders.startsWith('Bearer ')) {
      throw new UnauthenticatedError('No Token Present')
   }
   const token = authHeaders.split(' ')[1]
   try {
      const payload = await jwt.verify(token, process.env.JWT_SECRET)
      req.user = { userID: payload.userID, name: payload.name }
      next()
   } catch (error) {
      throw new UnauthenticatedError('Not Authorized to Access This Resource')
   }
}

module.exports = authorization