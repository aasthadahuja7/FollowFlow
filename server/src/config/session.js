const session = require("express-session");
const MongoStore = require("connect-mongo");
const connection = require('./db');
require("dotenv").config();

// const { createClient } = require("redis");
// const { default: RedisStore } = require("connect-redis");
// const { logger } = require("../utils/logger");
// const redisClient = createClient();
// redisClient
//   .connect()
//   .then(() => logger.log("info", "[Redis] client is up and running.."))
//   .catch(() => { logger.log("error", "[Redis] failed connect\n")});

// const redisStore = new RedisStore({
//   client: redisClient,
//   prefix: 'FollowFlow:',
// });

const mongoStore = MongoStore.create({
  mongoUrl: process.env.MONGODB_URI,
  collectionName: 'sessions',
});

module.exports = session({
  name: "followflow_session",
  secret: process.env.SECRET_KEY,
  resave: false,
  saveUninitialized: false,
  unset: "destroy",
  store: mongoStore,
  cookie: {
    httpOnly: true,
    secure: true, // Required for cross-site cookies
    sameSite: 'none', // Required for cross-site cookies
  },
});

// TODO: implement session info.
