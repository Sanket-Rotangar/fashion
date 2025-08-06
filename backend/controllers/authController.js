import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const getRegister = (req, res) => {
    res.render('register.ejs', { error: '' });
    }

export const postRegister = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.render('register', {error: 'User already exists'});
        }
        user = new User({
            name,
            email,
            password,
        });
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();
        const payload = {
            user: {
                id: user.id,
            },
        };
        jwt.sign(
            payload,
            'secret',
            {
                expiresIn: 360000,
            },
            (err, token) => {
                if (err) throw err;
                res.cookie('token', token, { httpOnly: true });
                res.redirect('/home');
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

export const getLogin = (req, res) => {
    if (req.cookies.token) {
        return res.redirect('/home');
    }
    res.render('login.ejs', { error: '' });
}

export const postLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user) {
            return res.render('login', {error: 'Invalid credentials'});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('login', {error: 'Invalid credentials'});
        }
        const payload = {
            user: {
                id: user.id,
            },
        };
        jwt.sign(
            payload,
            'secret',
            {
                expiresIn: 360000,
            },
            (err, token) => {
                if (err) throw err;
                res.cookie('token', token, { httpOnly: true });
                res.redirect('/home');
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

export const getLogout = (req, res) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
    res.redirect('/login');
}
