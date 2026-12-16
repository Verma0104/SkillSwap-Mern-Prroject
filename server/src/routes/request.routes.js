import express from 'express'
import { protect } from '../middlewares/auth.middleware.js'
import { createRequest, getRequest, updateRequest } from '../controllers/request.controller.js'

const reqRouter=express.Router()

reqRouter.post('/',protect,createRequest)
reqRouter.get('/',protect, getRequest)
reqRouter.put('/:id',protect,updateRequest)

export default reqRouter;