const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function readUsers() {
    try {
        const raw = fs.readFileSync(USERS_FILE, 'utf8');
        const users = JSON.parse(raw);
        return Array.isArray(users) ? users : [];
    } catch {
        return [];
    }
}

function writeUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

function findUser(users, usernameOrEmail) {
    const needle = String(usernameOrEmail || '').trim().toLowerCase();
    return users.find(
        (user) =>
            user.username.toLowerCase() === needle ||
            user.email.toLowerCase() === needle
    );
}

function toProfile(user) {
    return {
        'First Name': user.firstName,
        'Last Name': user.lastName,
        Gender: user.gender,
        'Date of Birth': user.dob,
        'Phone Number': user.phoneNumber,
        Username: user.username,
        Email: user.email,
    };
}

function handleSignup(body, res) {
    const firstName = String(body.firstName || '').trim();
    const lastName = String(body.lastName || '').trim();
    const gender = String(body.gender || '').trim();
    const dob = String(body.dob || '').trim();
    const phoneNumber = String(body.phoneNumber || '').trim();
    const username = String(body.username || '').trim();
    const email = String(body.email || '').trim();
    const password = String(body.password || '');
    const confirmPassword = String(body.confirmPassword || '');

    if (
        !firstName ||
        !lastName ||
        !gender ||
        !dob ||
        !phoneNumber ||
        !username ||
        !email ||
        !password ||
        !confirmPassword
    ) {
        return res.json({ success: false, message: 'Please fill in all the fields.' });
    }

    if (!email.includes('@')) {
        return res.json({ success: false, message: 'Please enter a valid email address.' });
    }

    if (password.length < 4) {
        return res.json({ success: false, message: 'Password must be at least 4 characters long.' });
    }

    if (password !== confirmPassword) {
        return res.json({ success: false, message: 'Passwords do not match.' });
    }

    const users = readUsers();

    if (users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
        return res.json({ success: false, message: 'Username already exists. Please choose another.' });
    }

    if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
        return res.json({ success: false, message: 'Email already registered. Please log in instead.' });
    }

    users.push({
        firstName,
        lastName,
        gender,
        dob,
        phoneNumber,
        username,
        email,
        password,
    });

    writeUsers(users);
    return res.json({ success: true, message: 'Account created successfully! You can now log in.' });
}

function handleLogin(body, res) {
    const usernameOrEmail = String(body.usernameOrEmail || '').trim();
    const password = String(body.password || '');

    if (!usernameOrEmail || !password) {
        return res.json({ success: false, message: 'Please enter your username/email and password.' });
    }

    const users = readUsers();
    const user = findUser(users, usernameOrEmail);

    if (!user || user.password !== password) {
        return res.json({ success: false, message: 'Invalid username/email or password.' });
    }

    return res.json({ success: true, message: 'Login successful!' });
}

function handleGetUserDetails(body, res) {
    const usernameOrEmail = String(body.usernameOrEmail || '').trim();
    const users = readUsers();
    const user = findUser(users, usernameOrEmail);

    if (!user) {
        return res.json({ success: false, message: 'User not found.' });
    }

    return res.json({ success: true, user: toProfile(user) });
}

function handleUpdateProfile(body, res) {
    const profileData = body.profileData || {};
    const username = String(profileData.Username || '').trim();

    if (!username) {
        return res.json({ success: false, message: 'Username is required to update profile.' });
    }

    const users = readUsers();
    const index = users.findIndex(
        (user) => user.username.toLowerCase() === username.toLowerCase()
    );

    if (index === -1) {
        return res.json({ success: false, message: 'User not found.' });
    }

    users[index] = {
        ...users[index],
        firstName: String(profileData['First Name'] || users[index].firstName).trim(),
        lastName: String(profileData['Last Name'] || users[index].lastName).trim(),
        gender: String(profileData.Gender || users[index].gender).trim(),
        dob: String(profileData['Date of Birth'] || users[index].dob).trim(),
        phoneNumber: String(profileData['Phone Number'] || users[index].phoneNumber).trim(),
        email: String(profileData.Email || users[index].email).trim(),
    };

    writeUsers(users);
    return res.json({ success: true, message: 'Profile updated successfully.' });
}

app.post('/api', (req, res) => {
    const action = req.body.action;

    switch (action) {
        case 'signup':
            return handleSignup(req.body, res);
        case 'login':
            return handleLogin(req.body, res);
        case 'getUserDetails':
            return handleGetUserDetails(req.body, res);
        case 'updateProfile':
            return handleUpdateProfile(req.body, res);
        default:
            return res.status(400).json({ success: false, message: 'Unknown action.' });
    }
});

app.listen(PORT, () => {
    console.log(`To-Do Manager API running at http://localhost:${PORT}/api`);
});
