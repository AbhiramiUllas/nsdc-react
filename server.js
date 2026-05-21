const express = require('express');
const ejs = require('ejs');
const bcrypt = require('bcrypt');
const db = require('./config/db');
const morgan = require('morgan');
const User = require('./model/user');

const app = express();
app.set('view engine', 'ejs');
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.get('/sign-up', (req, res) => {
    res.render('sign-up');
});

app.get('/login', (req, res) => {
    res.render('login');
});


app.post('/register', async(req, res) => {
    const { userName, email, password } = req.body;
    console.log(req.body);
    const ishashed = await bcrypt.hash(password, 10);

    await User.create({ 
        userName:userName,
        email:email,
        password:ishashed })

    res.send("Registration successful");
});
app.post('/login', async(req, res) => {
    const { email, password } = req.body;
    const userExist = await User.findOne({ email});
    if(!userExist){
        return res.send("signup first");
    }
    const isMatch = await bcrypt.compare(password, userExist.password);
    if(!isMatch){
        return res.send("email or password is incorrect");
    
    }
    res.send("login successful");
});
 
app.listen(3000);
