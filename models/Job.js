const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema({
   company: {
      type: String,
      required: [true, 'conpany field can not be empty'],
      maxlength: [30, 'must not be more than 30 characters']
   },
   position: {
      type: String,
      required: [true, 'position field can not be empty'],
      maxlength: [20, 'must not be more than 30 characters']
   },
   status: {
      type: String,
      enum: ['pending', 'interview', 'decline'],
      default: 'pending'
   },
   createdBy: {
      type: mongoose.Types.ObjectId,
      ref: 'User',
      required: [true, 'please provide User ID']
   }
}, { timestamps: true })

module.exports = mongoose.model('job', jobSchema)