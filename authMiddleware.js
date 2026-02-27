import jwt from 'jsonwebtoken'

export const protect = (req, res, next) => {
    if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    const token = req.headers.authorization.split(" ")[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.id
        next()
    } catch (error) {
        res.status(401).json({
            message: "Unauthorized"
        })
    }

}