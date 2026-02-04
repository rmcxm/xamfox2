var mongoose      = require('mongoose');
const MongoClient = require('mongodb').MongoClient;
const test        = require('assert');
var dbConfig      = require("../../../../config/db/getConfig.js");
var brandConfig   = require("../../../../config/brandconfig.js");
//var nodemailer    = require('nodemailer');
var fs            = require('fs');
var path          = require("path");
const Cookies     = require( 'universal-cookie');
var cookieParser  = require('cookie-parser');
var generator     = require('generate-password');
var md5           = require('md5');
var logger        = require("../../module/logger/logger.js");
var apiutils      = require("../../module/common/apiutils.js");


function brUserSettingsSaveTheme(req,res){
  mongoUserSettingsSaveTheme(req,res);
}

function mongoUserSettingsSaveTheme(req,res,callback){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' mongoUserSettingsSaveTheme() Enter...');
  //encrypth ... then match...
    MongoClient.connect(dbConfig.url, function(err, client) {
        const col = client.db(dbConfig.dbName).collection('UserProfile');
        //validation,safety checks : sess cookies check
        try {
          col.update({
            _id: {
              useremail: req.cookies.useremail
            }}, {$set:
              {theme: req.body.theme
             }
          	},
        	{ upsert : true }
      	);
	    res.cookie('theme', req.body.theme, {path: '/', httpOnly: false, secure: true, maxAge: dbConfig.AUTH_COOKIE_MAX_AGE });
        apiutils.brSend200Sync(req,res);
        } catch (e) {
          apiutils.brSend400Sync(req,res, msg=e);
        }
    });

}


module.exports = {
  brUserSettingsSaveTheme
}
