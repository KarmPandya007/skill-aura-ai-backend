import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { User } from '../models/user.js'

const registerUser = async (req, res) => {
    try {
        const { phone, password } = req.body
        let user = await User.findOne({ phone })

        if (user) {
            return res.status(400).json({
                message: "User already exists with this phone number"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        user = await User.create({
            phone, password: hashedPassword
        })

        res.status(201).json({
            message: "User created successfully",
            user
        })
    } catch (error) {
        res.status(500).json({
            message: `Error : ${error.message}`
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { phone, password } = req.body
        let user = await User.findOne({ phone })
        if (!user) {
            return res.status(400).json({
                message: `No user found with this phone number`
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: `Invalid credentials`
            })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            message: "User logged in successfully",
            token,
            user
        })
    } catch (error) {
        res.status(500).json({
            message: `Error : ${error.message}`
        })
    }
}

export { registerUser, loginUser }