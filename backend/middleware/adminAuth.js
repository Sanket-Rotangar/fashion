import jwt from 'jsonwebtoken';
import Admin from '../models/admin.js';

const adminAuth = async (req, res, next) => {
    try {
        const token = req.cookies.adminToken;
        if (!token) {
            return res.redirect('/admin/login');
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const admin = await Admin.findById(decoded.id);

        if (!admin) {
            return res.redirect('/admin/login');
        }

        req.admin = admin;
        next();
    } catch (error) {
        console.error(error);
        res.redirect('/admin/login');
    }
};

export default adminAuth;
