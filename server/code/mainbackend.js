var authHandlers = require("./module/auth/handlers.js");
var userHandlers = require("./module/user/handlers.js");
var logger = require("./module/logger/logger.js");
const uuidv1 = require('uuid/v1');
var brandConfig   = require("../../config/brandconfig.js");


function handleURL(req, res) {

  req.reqId = uuidv1();
  logger.logger.debug( 'Req Id: '+req.reqId+  ' Request cookies: '+'req.cookies.useremail: '+ req.cookies.useremail+ ', req.cookies.sessionId: '+ req.cookies.sessionId+ ', req.cookies.sessAuthId: '+ req.cookies.sessAuthId);
  logger.logger.debug( 'Req Id: '+req.reqId+ ', Req URL: '+ JSON.stringify(req.url)+ ', Req headers: '+JSON.stringify(req.headers));
  //verify cookies
  if (req.url.endsWith('/auth/register') && req.method === 'POST') {
    authHandlers.regHandler(req, res);
  }
  else if (req.url.match(/auth\/regconfirm/) && req.method === 'GET') {
    //console.log("..url=",req.url);
    authHandlers.regCHandler(req, res);
  }
  else if (req.url.match(/auth\/registerResend/) && req.method === 'POST') {
    //console.log("..url=",req.url);
    authHandlers.regResendHandler(req, res);
  }
  else if (req.url.endsWith('/auth/authenticate') && req.method === 'POST') {
    authHandlers.loginHandler(req, res);
  }
  else if (req.url.endsWith('/auth/loginForgot') && req.method === 'POST') {
    authHandlers.loginForgotHandler(req, res);
  }
  else if (req.url.endsWith('/auth/loginForgotSetPsw') && req.method === 'POST') {
    authHandlers.loginForgotSetPswHandler(req, res);
  }
  else if (req.url.endsWith('/auth/sessVerify') && req.method === 'POST') {
    //console.log('req.cookies.useremail:', req.cookies.useremail);
    //console.log('req.cookies.sessionId:', req.cookies.sessionId);
    //console.log('req.cookies.sessAuthId:', req.cookies.sessAuthId);
    authHandlers.cookieVerify(req, res);
  }
  else if (req.url.endsWith('/auth/logout') && req.method === 'POST') {
    //console.log('req.cookies.useremail:', req.cookies.useremail);
    //console.log('req.cookies.sessionId:', req.cookies.sessionId);
    //console.log('req.cookies.sessAuthId:', req.cookies.sessAuthId);
    authHandlers.logout(req, res);
  }
  else if (req.url.endsWith('/user/getProfileImage') && req.method === 'GET') {
    userHandlers.brGetUserProfileImage(req, res);
  }
  else if (req.url.split('?')[0].endsWith('/user/isUserProfileImageSet') && req.method === 'GET') {
    userHandlers.brIsUserProfileImageSet(req, res);
  }
  else if (req.url.endsWith('/user/setProfileImage') && req.method === 'POST') {
    userHandlers.brSetUserProfileImage(req, res);
  }
  else if (req.url.endsWith(brandConfig.brProfilePicDelURL) && req.method === 'GET') {
    userHandlers.brDelUserProfileImage(req, res);
  }
  else if (req.url.split('?')[0].endsWith('/user/setBasicData') && req.method === 'POST') {
    userHandlers.brUserBasicDataSet(req, res);
  }
  else if (req.url.split('?')[0].endsWith('/user/getBasicData') && req.method === 'GET') {
    userHandlers.brUserBasicDataGet(req, res);
  }
  else if (req.url.split('?')[0].endsWith('/user/setBasicDetails') && req.method === 'POST') {
    userHandlers.brUserBasicDetailsSet(req, res);
  }
  else if (req.url.split('?')[0].endsWith('/user/getBasicDetails') && req.method === 'GET') {
    userHandlers.brUserBasicDetailsGet(req, res);
  }
  else if (req.url.split('?')[0].endsWith('/user/settings/saveTheme') && req.method === 'POST') {
    userHandlers.brUserSettingsSaveTheme(req, res);
  }
  else {
    //unhandled
    //console.log('Unhandled ends with:', req.url.split('?')[0]);
    //console.log('Unhandled Req Url:', JSON.stringify(req.url, null, 2));
    //console.log('Unhandled Req Method:', JSON.stringify(req.method, null, 2));
    //console.log('Unhandled Req Body:', JSON.stringify(req.body, null, 2));
    logger.logger.error('Unhandled Req Url: '+ req.url + ' Unhandled Req Method:'+ req.method + ' Unhandled Req Body:'+JSON.stringify(req.body));

  }
}

module.exports = handleURL;
