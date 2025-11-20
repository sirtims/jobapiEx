const { StatusCodes } = require('http-status-codes')
const { NotFoundError, BadRequestError } = require('../errors')
const Jobs = require('../models/Job')

const getAllJobs = async (req, res) => {
   const { userID } = req.user
   const jobs = await Jobs.find({ createdBy: userID }).sort('createdAt')
   res.status(StatusCodes.OK).json({ count: jobs.length, jobs })

}
const getJob = async (req, res) => {
   const { user: { userID }, params: { id: jobID } } = req
   const job = await Jobs.findOne({ createdBy: userID, _id: jobID })
   if (!job) {
      throw new NotFoundError(`job with ID:${jobID} not found`)
   }
   res.status(StatusCodes.OK).json({ job })

}

const createJob = async (req, res) => {
   req.body.createdBy = req.user.userID
   const job = await Jobs.create({ ...req.body })
   res.status(StatusCodes.CREATED).json({ job })

}
const updateJob = async (req, res) => {
   const { body: { company, position }, user: { userID }, params: { id: jobID } } = req
   if (!company || !position) {
      throw new BadRequestError('company and position fields cannot be empty')
   }
   const job = await Jobs.findOneAndUpdate(
      { createdBy: userID, _id: jobID },
      { ...req.body },
      { new: true, runValidators: true }
   )
   if (!job) {
      throw new NotFoundError(`job with ID:${jobID} not found`)
   }
   res.status(StatusCodes.OK).json({ job })
}
const deleteJob = async (req, res) => {
   const { user: { userID }, params: { id: jobID } } = req
   const job = await Jobs.findOneAndDelete({ createdBy: userID, _id: jobID })
   if (!job) {
      throw new NotFoundError(`job with ID:${jobID} not found`)
   }
   res.status(StatusCodes.OK).send()
}

module.exports = {
   getAllJobs,
   getJob,
   createJob,
   updateJob,
   deleteJob
}