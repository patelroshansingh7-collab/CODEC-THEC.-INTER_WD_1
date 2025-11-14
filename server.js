const express = require('express');
const pg = require('pg');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const passport = require('passport');
const TwitterStrategy = require('passport-twitter').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy; // For Instagram
const cron = require('node-cron');
const fetch = require('node-fetch');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());

// Database Pool
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Passport Setup for Auth
// Local Auth (email/password)
passport.use(new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
  // Query DB, check password with bcrypt.compare
  // ...
}));

// Twitter OAuth
passport.use(new TwitterStrategy({
  consumerKey: process.env.TWITTER_API_KEY,
  consumerSecret: process.env.TWITTER_API_SECRET,
  callbackURL: process.env.TWITTER_CALLBACK_URL
}, async (token, tokenSecret, profile, done) => {
  // Store token in DB for user
  // ...
}));

// Instagram (via Facebook Strategy, scope: ['instagram_basic', 'pages_show_list'])
passport.use(new FacebookStrategy({
  clientID: process.env.INSTAGRAM_APP_ID,
  clientSecret: process.env.INSTAGRAM_APP_SECRET,
  callbackURL: process.env.INSTAGRAM_CALLBACK_URL,
  profileFields: ['id', 'displayName'] // Adjust for Instagram
}, async (accessToken, refreshToken, profile, done) => {
  // Store accessToken in DB
  // ...
}));

// JWT Strategy for protected routes
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
passport.use(new JwtStrategy({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET
}, async (jwt_payload, done) => {
  // Verify user from DB
  // ...
}));

app.use(passport.initialize());

// Routes
// Auth Routes (register, login, /auth/twitter, /auth/instagram)
app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  // Insert into users table, return JWT
  // ...
});

// Metrics Fetch Route (Protected)
app.get('/api/metrics', passport.authenticate('jwt', { session: false }), async (req, res) => {
  const userId = req.user.id;
  // Fetch tokens from DB
  // For Twitter: fetch('https://api.twitter.com/2/users/me', { headers: { Authorization: `Bearer ${token}` } })
  // For Instagram: fetch(`https://graph.instagram.com/me?fields=id,username&access_token=${token}`)
  // Store in metrics table
  // Return data
});

// Post Scheduling Route
app.post('/api/schedule', passport.authenticate('jwt', { session: false }), async (req, res) => {
  const { platform, content, scheduledTime } = req.body;
  // Insert into scheduled_posts
});

// Cron Job for Posting
cron.schedule('* * * * *', async () => { // Every minute, check DB for due posts
  // Query scheduled_posts where scheduled_time <= NOW() and posted=false
  // For each: Post to API (e.g., Twitter: POST /tweets, Instagram: POST /media)
  // Update posted=true
});

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));