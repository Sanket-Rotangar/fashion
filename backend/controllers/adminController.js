// Admin Controller
import Admin from '../models/admin.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export const getAdminLogin = (req, res) => {
    res.render('admin/login');
};

export const postAdminLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.redirect('/admin/login');
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.redirect('/admin/login');
        }

        const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
            expiresIn: '30m',
        });

        res.cookie('adminToken', token, { httpOnly: true });
        res.redirect('/admin/dashboard');
    } catch (error) {
        console.error(error);
        res.redirect('/admin/login');
    }
};

export const getAdminDashboard = (req, res) => {
    const page = req.params.page || 'dashboard';
    res.render('admin/Admin', { page });
};

export const getLogout = (req, res) => {
    res.clearCookie('adminToken');
    res.redirect('/admin/login');
};
 