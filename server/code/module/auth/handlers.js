var db_utils = require("./db_utils.js");
var login_db_utils = require("./login_db_utils.js");

function regHandler(req, res) {
  db_utils.registerUser(req,res);
}

function regCHandler(req, res) {
  db_utils.regConfirmUser(req,res);
}

function regResendHandler(req, res) {
  db_utils.regResend(req,res);
}

function loginHandler(req, res) {
  login_db_utils.loginHandler(req,res);
}
function loginForgotHandler(req, res) {
  login_db_utils.loginForgotHandler(req,res);
}

function loginForgotSetPswHandler(req, res) {
  login_db_utils.loginForgotSetPswHandler(req,res);
}

function cookieVerify(req, res) {
  login_db_utils.cookieVerify(req,res);
}

function logout(req, res) {
  login_db_utils.logout(req,res);
}

module.exports = {
  regHandler,
  regCHandler,
  regResendHandler,
  loginHandler,
  loginForgotHandler,
  loginForgotSetPswHandler,
  cookieVerify,
  logout
}
