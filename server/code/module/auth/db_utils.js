/*
User Registration APIs Handling
*/

const MongoClient = require('mongodb').MongoClient;
const test        = require('assert');
var dbConfig      = require("../../../../config/db/getConfig.js");
var brandConfig   = require("../../../../config/brandconfig.js");
var nodemailer    = require('nodemailer');
var path          = require("path");
var generator     = require('generate-password');
var md5           = require('md5');
var logger        = require("../../module/logger/logger.js");
var mkdirp        = require('mkdirp');
const uuidv4      = require('uuid/v4');
var brGeneralUtils  = require('../common/brGeneralUtils.js');
var ncp           = require('ncp').ncp;
ncp.limit = 16;

//Email Config
var transporter = nodemailer.createTransport({
 service: 'gmail',
 auth: {
        user: 'rmis7170@gmail.com',
        pass: 'zxt@123prn'
    }
});

function regResend(req,res){
  //Validation TBDBR
  mongoregResendHandler(req,res,userProfileRegResend);
}

function mongoregResendHandler(req,res,callback) {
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
      handleException("mongoregResendHandler",e,req,res);
    }
  });
};

function userProfileRegResend(req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' userProfileRegResend() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    regResendMain(req,res,items);
  }
  else {
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.body.useremail + '\' doesn\'t exist!';
    res.end();
  }
}

function regResendMain(req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' regResendMain() items[0].password:'+ JSON.stringify(items[0].password));
  //encrypth ... then match...
  if(items[0].password == req.body.password && items[0].verified == false){
    MongoClient.connect(dbConfig.url, function(err, client) {
        const col = client.db(dbConfig.dbName).collection('UserProfile');

        //generate token
        var uniqueStr = generator.generate({
            length: 20,
            numbers: true
        });
        var useremailMd5 = md5(req.body.useremail);
        var token = useremailMd5 + uniqueStr;

        try {
          col.update({
            _id: {
              useremail: req.body.useremail
            }}, {$set:
              {veri_token: token,
              verified: false}

          });

          //Send email & 200 OK
          authConfURL = brandConfig.domainURL+'/auth/regconfirm/?eml='+req.body.useremail+'&token='+token;
          sendRegistrationEmail(req.body.useremail,authConfURL,req,res);

          //send 200 ok
          res.statusCode = 200;
          res.statusMessage = 'ok';
          res.write('Success! Now go to your inbox and verify email.');
          res.end('ok');

        } catch (e) {
          handleException("regResendMain",e,req,res);
        }
    });
  }
  else{
    res.statusCode = 400;
    if (items[0].verified == true){
      res.statusMessage = 'Email \'' + req.body.useremail + '\' is already verified!';
    }
    else if (items[0].verified == false && items[0].password != req.body.password ){
      res.statusMessage = 'Password is wrong. Try forgot password.';
    }
    else{
      res.statusMessage = 'Unknown error.';
    }
    res.end();
  }
}

function regConfirmUser(req,res){
  try{
    url=req.url;
    query = url.split('?')[1];
    emlstr = query.split('&')[0];
    email = emlstr.split('=')[1];
    tokenstr = query.split('&')[1];
    token = tokenstr.split('=')[1];
  }
  catch(e){
    handleException400("regConfirmUser",e,req,res);
  }
  //verify in db
  mongoConfirmRegFindUser(email,token,req,res,regConfirmFinderCb);
}

function regConfirmFinderCb(email,reqtoken,req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' regConfirmFinderCb() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    //mongoSaveNewUserInDB(req,res);
    //match token
    //logger.logger.debug( 'Req Id: '+req.reqId+  ' regConfirmFinderCb() items:', items, 'items.length > 0: ', items.length > 0);
    logger.logger.debug( 'Req Id: '+req.reqId+  ' regConfirmFinderCb() items[0].token:'+ items[0].veri_token);
    if(items[0].veri_token == reqtoken){
      MongoClient.connect(dbConfig.url, function(err, client) {
        const col = client.db(dbConfig.dbName).collection('UserProfile');
        try {
          col.update({
            _id: {
              useremail: email
            }}, {$set:
              {verified: true}

          });

          res.sendFile(path.join(__dirname+'/reg_success.html'));

        } catch (e) {
          handleException("regConfirmFinderCb",e,req,res);
        }
      });
    }
    else{
      res.sendFile(path.join(__dirname+'/reg_fail_expire.html'));
    }
  }
  else {
    res.sendFile(path.join(__dirname+'/reg_fail_expire.html'));//no such record
  }
}

function mongoConfirmRegFindUser(email,reqtoken,req,res,callback){
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserProfile');
      col.find({
        _id: {
          useremail: email
        }
      }).toArray(function(err, items) {
        callback(email,reqtoken,req,res,items);
        client.close();
      });
    }
    catch (e) {
      handleException("regConfirmUser",e,'',res);
    }
  });
}

function sendRegistrationEmail(receiverEmail,authConfURL,req,res){
  const mailOptions = {
    from: 'rmis7170@gmail.com', // sender address
    to: receiverEmail, // list of receivers
    subject: 'Confirm your email', // Subject line
    html: '<h1>'+brandConfig.brandName+'</h1><br/>'+'<p>Please confirm your email by clicking the link below: <br/><br/>'+authConfURL+' </p>'// plain text body
  };
  transporter.sendMail(mailOptions, function (err, info) {
     if(err){
       logger.logger.debug('Req Id: '+req.reqId+ JSON.stringify(err));
       res.statusCode = 400;
       res.statusMessage = 'Email to \'' + req.body.useremail + '\' could not be sent. Please retry after some time.';
       res.write('this is body');
       res.end('ok');
       //Delete record
     }
     else{
       logger.logger.debug('Req Id: '+req.reqId+ ', new user registration mail sent, ' + JSON.stringify(info));
     }
  });
}

function registerUser(req,res){
  //ADD SERVER SIDE VALIDATION HERE! TBDBR

  mongoRegisterUser(req,res,userProfileAddUser);
}

function mongoSaveNewUserInDB(req,res) {
  MongoClient.connect(dbConfig.url, function(err, client) {
    const col = client.db(dbConfig.dbName).collection('UserProfile');

    //generate token
    var uniqueStr = generator.generate({
        length: 20,
        numbers: true
    });
    var useremailMd5 = md5(req.body.useremail);
    var token = useremailMd5 + uniqueStr;

    try {
      col.insert({
        _id: {
          useremail: req.body.useremail
        },
        password: req.body.password,
        veri_token: token,
        verified: false
      });

      //Send email & 200 OK
      authConfURL = brandConfig.domainURL+'/auth/regconfirm/?eml='+req.body.useremail+'&token='+token;
      sendRegistrationEmail(req.body.useremail,authConfURL,req,res);

      //send 200 ok
      res.statusCode = 200;
      res.statusMessage = 'ok';
      res.write('Success! Now go to your inbox and verify email.');
      res.end('ok');

      var reqId = req.reqId, reqEmail = req.body.useremail;
      //do Other Registration Task
      setTimeout( function(){
        doNewUserRegTasks(reqId,reqEmail);
      },10000);

    } catch (e) {
      handleException("mongoSaveNewUserInDB",e,req,res);
    }
  });
};


function mongoRegisterUser(req,res,callback) {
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
      handleException("mongoRegisterUser",e,req,res);
    }
  });
};

function userProfileAddUser(req,res,items){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' userProfileAddUser() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.body.useremail + '\' is already registered';
    res.write('this is body');
    res.end('ok');
  }
  else {
    mongoSaveNewUserInDB(req,res);
  }
}

//******************************************* NEW USER Registration other tasks *****************************************
function doNewUserRegTasks(reqid,reqemail){
  loggerWrapper("doNewUserRegTasks(): reqid: "+reqid+ ", reqemail: "+reqemail);
  //assign unique id
  brAssignNewUserID(reqid,reqemail,brAssignNewUserIDCb);
  //create user folder
  //brCreateUserFolder(reqid,reqemail,brCreateUserFolderCb);
}

function brAssignNewUserID(reqid,reqemail,callback){
  loggerWrapper("brAssignNewUserID(): reqid: "+reqid+ ", reqemail: "+reqemail);
//

  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserId');
      col.find({
        _id: {
          useremail: reqemail
        }
      }).toArray(function(err, items) {
        callback(reqid,reqemail,items);
        client.close();
      });
    }
    catch (e) {
      logger.logger.error("brAssignNewUserID(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", exception: "+ e );
    }
  });
}

function brAssignNewUserIDCb(reqid,reqemail,items){
  logger.logger.debug("brAssignNewUserIDCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", items.length: "+ JSON.stringify(items.length) );

  if (items.length > 0){
    logger.logger.error("brAssignNewUserIDCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", entry already exists in UserId collection." );
  }
  else{
    brSetNewUserID(reqid,reqemail,brSetNewUserIDCb);
  }
}

function brSetNewUserID(reqid,reqemail,callback){
  loggerWrapper("brSetNewUserID(): reqid: "+reqid+ ", reqemail: "+reqemail);
  var uid         = brGeneralUtils.brGenerateRandomStr( len=brandConfig.UID_length, alphanumeric=true );
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserId');
      col.find({"UID":uid}).toArray(function(err, items) {
        if (items.length == 0){
          logger.logger.debug("brSetNewUserID(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", that UID not found in table UserId." );
          callback(reqid,reqemail,uid);
        }
        else{
          logger.logger.debug("brSetNewUserID(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", that UID is found in table UserId. Trying with another UID." );
          brSetNewUserID(reqid,reqemail,uid);
        }
        client.close();
      });
    }
    catch (e) {
      logger.logger.error("brSetNewUserID(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", exception: "+ e );
    }
  });
}

function brSetNewUserIDCb(reqid,reqemail,newUserId){
  logger.logger.debug("brSetNewUserIDCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", newUserId: "+ JSON.stringify(newUserId) );
  //var newUserId = parseInt(newUserId) + 1;
  logger.logger.debug("brSetNewUserIDCb(): reqid: "+ reqid+ ", updated newUserId: "+ newUserId);
  MongoClient.connect(dbConfig.url, function(err, client) {
    const col = client.db(dbConfig.dbName).collection('UserId');
    try {
      col.insert({
        _id: {
          useremail: reqemail
        },
        UID: newUserId
      },function(err,records){
        brCreateUserFolder(reqid,reqemail,brCreateUserFolderCb);
    });
    } catch (e) {
      logger.logger.debug("brSetNewUserIDCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", exception: "+e );
    }
  });


  MongoClient.connect(dbConfig.url, function(err, client) {
    const col = client.db(dbConfig.dbName).collection('UserBasicDetails');
    try {
      col.insert({
        _id: {
          UID: newUserId
        }
        
      },function(err,records){
        //brCreateUserFolder(reqid,reqemail,brCreateUserFolderCb);
    });
    } catch (e) {
      logger.logger.debug("brSetNewUserIDCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", exception: "+e );
    }
  });


  MongoClient.connect(dbConfig.url, function(err, client) {
    const col = client.db(dbConfig.dbName).collection('UserBasicData');
    try {
      col.insert({
        _id: {
          UID: newUserId
        }
        
      },function(err,records){
        //brCreateUserFolder(reqid,reqemail,brCreateUserFolderCb);
    });
    } catch (e) {
      logger.logger.debug("brSetNewUserIDCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", exception: "+e );
    }
  });



}

function brCreateUserFolder(reqid,reqemail,callback){
  logger.logger.debug("brCreateUserFolder(): reqid: "+reqid+", reqemail: "+reqemail );
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserId');
      col.find({
        _id: {
          useremail: reqemail
        }
      }).toArray(function(err, items) {
        callback(reqid,reqemail,items);
        client.close();
      });
    }
    catch (e) {
      logger.logger.error("brCreateUserFolder(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", exception: "+ e );
    }
  });
}

function brCreateUserFolderCb(reqid,reqemail,items){
  logger.logger.debug("brCreateUserFolderCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", items: "+ JSON.stringify(items) );
  if (items.length > 0){
    var userId = items[0].UID;
    var userDirPath = path.resolve(brandConfig.brUserDataPath,'./users/'+userId);
    //var isDirectory = userDirPath => fs.lstatSync(userDirPath).isDirectory()
    //fs.mkdir(userDirPath);
    mkdirp(userDirPath, function (err) {
        if (err) logger.logger.error("brCreateUserFolderCb(): mkdirp(): err: "+err)
        else {
          logger.logger.debug("brCreateUserFolderCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", created user folder: "+ JSON.stringify(userDirPath))
          ncp(path.resolve(brandConfig.brUserDataPath,'./common/'), userDirPath+'/', function (err) {
          if (err) {
            return logger.logger.error("brCreateUserFolderCb(): ncp(): err: "+err);
          }
          logger.logger.debug("brCreateUserFolderCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", copied basic folders in user folder: "+ JSON.stringify(userDirPath))
          });

    }});
  }
  else{
    logger.logger.error("brCreateUserFolderCb(): reqid: "+ reqid+ ", reqemail: "+ reqemail+ ", entry does not exists in UserId collection." );
  }
}

function handleException(func_name,e,req,res){
  errmsg = 'Req Id: '+req.reqId+ " In " + func_name + "(), exception caught: " + e;
  logger.logger.debug(errmsg);
  logger.logger.debug('Req Id: '+req.reqId+ "Sending 500 Internal Server Error");
  res.statusCode = 500;
  res.statusMessage = "500 Internal Server Error Occurred";
  res.write('this is body');
  res.end();
}
function handleException400(func_name,e,req,res){
  errmsg = 'Req Id: '+req.reqId+  " In " + func_name + "(), exception caught: " + e;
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
  registerUser,
  regConfirmUser,
  regResend
}
