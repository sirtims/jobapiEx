const { CustomAPIError } = require('../errors')
const { StatusCodes } = require('http-status-codes')
const errorHandlerMiddleware = (err, req, res, next) => {

  const customError = {
    statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
    msg: err.message || 'something went wrong please try again later'
  }

  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(item => item.message).join(',')
    customError.msg = message
    customError.statusCode = StatusCodes.BAD_REQUEST
  }
  if (err.name === 'CastError') {
    customError.msg = `No item found with ID: ${err.value}`
    customError.statusCode = StatusCodes.NOT_FOUND
  }
  if (err.code && err.code === 11000) {
    customError.msg = 'email already exist'
    customError.statusCode = StatusCodes.CONFLICT

  }
  return res.status(customError.statusCode).json({ msg: customError.msg })
}

module.exports = errorHandlerMiddleware
