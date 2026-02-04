
// Connection url
const url = 'mongodb://localhost:27017';
// Database Name
const dbName = 'xamfox';

var USER_SESSION_EXPIRY_T = 259200; //DB cookie delete in 3 days
var AUTH_COOKIE_MAX_AGE = USER_SESSION_EXPIRY_T*1000;//client cookie delete in 3 days


module.exports = {
  url, dbName,
  USER_SESSION_EXPIRY_T, AUTH_COOKIE_MAX_AGE
  }
