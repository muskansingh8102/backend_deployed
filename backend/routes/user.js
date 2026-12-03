import express from 'express'
import { signup } from '../controllers/user.js'
import { login } from '../controllers/user.js'

const router=express.Router()

router.post("/user/signup",signup)
router.post("/user/login",login)




export default router