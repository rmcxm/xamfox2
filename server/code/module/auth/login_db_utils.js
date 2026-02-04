var mongoose = require('mongoose');
const MongoClient = require('mongodb').MongoClient;
const test = require('assert');
var dbConfig      = require("../../../../config/db/getConfig.js");
var brandConfig   = require("../../../../config/brandconfig.js");
var nodemailer = require('nodemailer');
var path    = require("path");
const Cookies = require( 'universal-cookie');
var cookieParser = require('cookie-parser');
var generator     = require('generate-password');
var md5           = require('md5');
var logger = require("../../module/logger/logger.js");
var transporter = nodemailer.createTransport({
 service: 'gmail',
 auth: {
        user: 'rmis7170@gmail.com',
        pass: 'Ginger@123'
    }
});




function loginForgotSetPswHandler(req,res){
  //ADD SERVER SIDE VALIDATION HERE! TBDBR
  mongologinForgotSetPswHandler(req,res,userProfileSetUserPsw);
}

function mongologinForgotSetPswHandler(req,res,callback) {
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserProfile');
      col.find({
        _id: {
          useremail: req.body.useremail
        }
      }).toArray(function(err, items) {
        callback(req,res,items);
        client.close();
      });
    }
    catch (e) {
      handleException("mongologinForgotSetPswHandler",e,req,res);
    }
  });
};

function userProfileSetUserPsw(req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' userProfileSetUserPsw() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {

    MongoClient.connect(dbConfig.url, function(err, client) {
        const col = client.db(dbConfig.dbName).collection('UserProfile');

        //generate token
        /*var uniqueStr = generator.generate({
            length: 20,
            numbers: true
        });
        var useremailMd5 = md5(req.body.useremail);
        var token = useremailMd5 + uniqueStr;*/

        try {
          col.update({
            _id: {
              useremail: req.body.useremail
            }}, {$set:
              {password: req.body.password
              }

          });



          //send 200 ok
          res.statusCode = 200;
          res.statusMessage = 'ok';
          res.write('Success! Now you can login with new password.');
          res.end('ok');

        } catch (e) {
          handleException("userProfileSetUserPsw",e,req,res);
        }
    });

  }
  else {
    //mongoSaveNewUserInDB(req,res);
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.body.useremail + '\' not found!';
    res.end();
  }
}




function loginForgotHandler(req,res){
  mongoLoginForgotUser(req,res,userProfileLoginForgotUser);
}

function mongoLoginForgotUser(req,res,callback) {
  //logger.logger.debug( 'Req Id: '+req.reqId+  ' mongoLoginUser() req.body.useremail:', req.body.useremail);

  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserProfile');
      col.find({
        _id: {
          useremail: req.body.useremail
        }
      }).toArray(function(err, items) {
        callback(req,res,items);
        client.close();
      });
    }
    catch (e) {
      handleException("mongoLoginForgotUser",e,req,res);
    }
  });
};

function userProfileLoginForgotUser(req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' userProfileLoginForgotUser() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    res.statusCode = 200;
    res.statusMessage = 'ok';
    //send some token
    res.write('Successful!');
    res.end('ok');
  }
  else {
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.body.useremail + '\' is not registered!';
    res.end();
  }
}





function loginHandler(req,res){
  mongoLoginUser(req,res,userProfileLoginUser);
}

function mongoLoginUser(req,res,callback) {
  //logger.logger.debug( 'Req Id: '+req.reqId+  ' mongoLoginUser() req.body.useremail:', req.body.useremail);

  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserProfile');
      col.find({
        _id: {
          useremail: req.body.useremail
        }
      }).toArray(function(err, items) {
        callback(req,res,items);
        client.close();
      });
    }
    catch (e) {
      handleException("mongoLoginUser",e,req,res);
    }
  });
};

function userProfileLoginUser(req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' userProfileLoginUser() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    loginUserMain(req,res,items);
  }
  else {
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.body.useremail + '\' is not registered!';
    res.end();
  }
}

function loginUserMain(req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' loginUserMain() items[0].password:'+ JSON.stringify(items[0].password));

  //encrypth ... then match...
  if(items[0].password == req.body.password && items[0].verified == true){
    //const cookies = new Cookies( res.headers.cookie );
    //cookies.set('useremail', req.body.password, { path: '/', httpOnly: true });
    setAuthCookies(req,res,items[0].theme);
  }
  else{
    res.statusCode = 400;
    if (items[0].verified == false){
      res.statusMessage = 'Email \'' + req.body.useremail + '\' is not verified yet, click \'send verification email\' in signup page!';
    }
    else if (items[0].verified == true && items[0].password != req.body.password ){
      res.statusMessage = 'Password is wrong. Try forgot password.';
    }
    else{
      res.statusMessage = 'Login - other error.';
    }
    res.end();
  }
}

function setAuthCookies(req,res,theme){
  var sessId        = getSessionID(req.body.useremail);
  var sessionCookie = getSessionCookie(req.body.useremail);
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const coluid = client.db(dbConfig.dbName).collection('UserId');
      coluid.find({
        _id: {
          useremail: req.body.useremail
        }
      }).toArray(function(err, items) {

        var userId = items ? items[0].UID : '';

        const col = client.db(dbConfig.dbName).collection('UserSessionCred');
        col.update({
          _id: {
            useremail: req.body.useremail,
            sessionId: sessId
          }},
          {$set:{"sessionCookie" : sessionCookie, "lastModifiedDate": new Date()}}, { upsert: true });

          res.cookie('UID', userId, {path: '/', httpOnly: false, secure: true, maxAge: dbConfig.AUTH_COOKIE_MAX_AGE });
          res.cookie('useremail', req.body.useremail, {path: '/', httpOnly: true, secure: true, maxAge: dbConfig.AUTH_COOKIE_MAX_AGE });
          res.cookie('sessionId', sessId, {path: '/', httpOnly: true, secure: true, maxAge: dbConfig.AUTH_COOKIE_MAX_AGE});
          res.cookie('sessAuthId', sessionCookie, {path: '/', httpOnly: true, secure: true, maxAge: dbConfig.AUTH_COOKIE_MAX_AGE });
          res.cookie('theme', theme, {path: '/', httpOnly: false, secure: true, maxAge: dbConfig.AUTH_COOKIE_MAX_AGE });

          res.statusCode = 200;
          res.statusMessage = 'ok';
          //send some token
          res.write('Login Successful!');
          res.end('ok');

        client.close();
      });
    }
    catch (e) {
      handleException("setAuthCookies",e,req,res);
    }
  });
}
function getSessionID(uemail){
  var uniqueStr = generator.generate({
      length: 20,
      numbers: true
  });
  return uniqueStr;
}
function getSessionCookie(){
  var uniqueStr = generator.generate({
      length: 20,
      numbers: true
  });
  return uniqueStr;
}

function cookieVerify(req,res){
  mongoCookieVerify(req,res,cookieVerifyCb);
}

function mongoCookieVerify(req,res,callback) {
  if (req.cookies.useremail && req.cookies.useremail.length > 0 && req.cookies.sessionId && req.cookies.sessionId.length > 0 &&
  req.cookies.sessAuthId && req.cookies.sessAuthId.length > 0 ){
    MongoClient.connect(dbConfig.url, function(err, client) {
      try{
        const col = client.db(dbConfig.dbName).collection('UserSessionCred');
        col.find({
          _id: {
            useremail: req.cookies.useremail,
            sessionId: req.cookies.sessionId
          }
        }).toArray(function(err, items) {
          callback(req,res,items);
          client.close();
        });
      }
      catch (e) {
        handleException("mongoCookieVerify",e,req,res);
      }
    });
  }
  else{
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.cookies.useremail + '\' , client user cookies are null!';
    res.end();
  }
}

function cookieVerifyCb(req,res,items){
  //logger.logger.debug( 'Req Id: '+req.reqId+  ' cookieVerifyCb() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    cookieVerifyMain(req,res,items);
  }
  else {
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.cookies.useremail + '\' has no login credentials stored!';
    res.end();
  }
}

function cookieVerifyMain(req,res,items){
  //logger.logger.debug( 'Req Id: '+req.reqId+  ' cookieVerifyMain() items[0].useremail: '+ JSON.stringify(items[0].useremail));
  //logger.logger.debug( 'Req Id: '+req.reqId+  ' Request Id: '+ req.reqId);

  //encrypth ... then match...
  if((items[0].sessionCookie == req.cookies.sessAuthId)){
    MongoClient.connect(dbConfig.url, function(err, client) {
      try{
        //logger.logger.debug( 'Req Id: '+req.reqId+  ' cookieVerifyMain() items[0].useremail: '+ JSON.stringify(items[0].useremail)+ ', sessionId: ',JSON.stringify(items[0].sessionId));
        const col = client.db(dbConfig.dbName).collection('UserSessionCred');
        col.update({
          _id: {
            useremail: req.cookies.useremail,
            sessionId: req.cookies.sessionId
          }},
          {$set:{"lastModifiedDate": new Date()}});

          //res.cookie('useremail', '', {path: '/', httpOnly: true, secure: true });
          //res.cookie('sessionId', '', {path: '/', httpOnly: true, secure: true });
          //res.cookie('sessAuthId', '', {path: '/', httpOnly: true, secure: true });
          res.statusCode = 200;
          res.statusMessage = 'ok';
          //send some token
          res.write('Auth Successful!');
          res.end('ok');
      }
      catch (e) {
        handleException("cookieVerifyMain",e,req,res);
      }
    });
  }
  else{
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.body.useremail + '\' has login credentials mismatch error!';
    res.end();
  }
}

function logout(req,res){
  mongoLogout(req,res,logoutCb);
}
function mongoLogout(req,res,callback) {
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserSessionCred');
      col.deleteOne({
        _id: {
          useremail: req.cookies.useremail,
          sessionId: req.cookies.sessionId
        }
      });

      callback(req,res);
    }
    catch (e) {
      handleException("mongoLogout",e,req,res);
    }
  });
};
function logoutCb(req,res){
  res.cookie('useremail', '', {path: '/', httpOnly: true, secure: true, maxAge: 5 });
  res.cookie('sessionId', '', {path: '/', httpOnly: true, secure: true, maxAge: 5 });
  res.cookie('sessAuthId', '', {path: '/', httpOnly: true, secure: true, maxAge: 5 });
  res.cookie('UID', '', {path: '/', httpOnly: false, secure: true, maxAge: 5 });
  res.statusCode = 200;
  res.statusMessage = 'ok';
  //send some token
  res.write('Logout Successful!');
  res.end('ok');
}

function handleException(func_name,e,req,res){
  errmsg = 'Req Id: '+req.reqId+" In " + func_name + "(), exception caught: " + e;
  logger.logger.debug(errmsg);
  //>> log to file
  logger.logger.debug('Req Id: '+req.reqId+" Sending 500 Internal Server Error");
  res.statusCode = 500;
  res.statusMessage = "500 Internal Server Error Occurred";
  res.write('this is body');
  res.end();
}
function handleException400(func_name,e,req,res){
  errmsg = 'Req Id: '+req.reqId+" In " + func_name + "(), exception caught: " + e;
  logger.logger.debug(errmsg);
  logger.logger.debug('Req Id: '+req.reqId+" Sending 400 Internal Server Error");
  res.statusCode = 400;
  res.statusMessage = "400 Internal Server Error Occurred";
  res.write('this is body');
  res.end();
}
function loggerWrapper(logmsg){
  logger.logger.debug(logmsg);
}

module.exports = {
  loginHandler,
  loginForgotHandler,
  loginForgotSetPswHandler,
  cookieVerify,
  logout
}
