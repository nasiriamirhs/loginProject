const express = require('express')
const mongoose = require("mongoose")
const userModel = require("./schemas/userSchema")
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')
const router = express.Router()

const jwtSecret = "123456"

const validator = (req, res, next) => {
    const { userName, password } = req.body;
    if (!userName || !password) {
        return res.status(400).json({ error: "all fields are mandatory" })
    }
    next()
}

const doesExist = async (req, res, next) => {
    const { userName, password } = req.body;
    const existingUser = await userModel.findOne({ name: userName })
    if (existingUser) {
        return res.status(401).json({ error: "user already exists" })
    }
    next()
}

const isAuth = (req, res, next) => {
    const cookieToken = req.cookies.token
    if (!cookieToken) {
        return res.status(400).json({ errorMessage: "unauthorized" })
    }
    next()
}

router.route("/signUp").post(validator, doesExist, async (req, res, next) => {
    try {
        const { userName, password } = req.body
        const hashedPass = await bcrypt.hash(password, 12)
        const savedData = new userModel({
            name: userName,
            password: hashedPass,
        })
        const createdUser = await savedData.save();
        const cookieToken = jwt.sign({ username: createdUser.name }, jwtSecret, { expiresIn: "7d" })

        return res.status(201).cookie("token", cookieToken).json({ message: "user created" })

    } catch (error) {
        return res.status(400).json({ errorMessage: error })
    }
});

router.route("/login").post(validator, async (req, res, next) => {
    try {
        const { userName, password } = req.body
        const user = await userModel.findOne({ name: userName })
        if (!user) {
            return res.status(400).json({ errorMessage: "user not found" })
        }
        const comparedPass = await bcrypt.compare(password, user.password)

        if (!comparedPass) {
            return res.status(400).json({ errorMessage: "password didn't match" })
        }
        const cookie = jwt.sign({ username: user.name }, jwtSecret, { expiresIn: "7d" })
        return res.status(200).cookie("token", cookie , {secure : true}).json({ message: "logged in successfuly" })
    } catch (error) {
        res.status(400).json({ errorMessage: error })
    }
}).get(isAuth, async (req, res, next) => {
    const users =await userModel.find()
    return res.status(200).json(users)
})

router.route("/me").get(isAuth , (req , res , next) => {
    const token = req.cookies.token
    const decodedToken = jwt.verify(token , jwtSecret)
    const nameUser = decodedToken.username
    res.status(200).json({nameUser : nameUser})
})
module.exports = router