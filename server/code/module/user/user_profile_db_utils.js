var mongoose      = require('mongoose');
const MongoClient = require('mongodb').MongoClient;
const test        = require('assert');
var dbConfig      = require("../../../../config/db/getConfig.js");
var brandConfig   = require("../../../../config/brandconfig.js");
var nodemailer    = require('nodemailer');
var fs            = require('fs');
var path          = require("path");
const Cookies     = require( 'universal-cookie');
var cookieParser  = require('cookie-parser');
var generator     = require('generate-password');
var md5           = require('md5');
var logger        = require("../../module/logger/logger.js");
var apiutils      = require("../../module/common/apiutils.js");

var transporter = nodemailer.createTransport({
 service: 'gmail',
 auth: {
        user: 'rmis7170@gmail.com',
        pass: 'Ginger@123'
    }
});

function brUserBasicDetailsGet(req,res){
  mongoGetUserBasicDetails(req,res,getUserBasicDetailsCb);
}

function mongoGetUserBasicDetails(req,res,callback) {
  //logger.logger.debug('mongoLoginUser() req.body.useremail:', req.body.useremail);
  if (req.cookies.useremail && req.cookies.useremail.length > 0 && req.cookies.sessionId && req.cookies.sessionId.length > 0 &&
  req.cookies.sessAuthId && req.cookies.sessAuthId.length > 0 ){
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserBasicDetails');
      col.find({
        _id: {
          UID: req.cookies.UID
        }
      }).toArray(function(err, items) {
        callback(req,res,items);
        client.close();
      });
    }
    catch (e) {
      handleException("mongoGetUserBasicDetails",e,req,res);
    }
  });
  }
  else{
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.cookies.useremail + '\' , client user cookies are null, fetch failed!';
    res.end();
  }
};

function getUserBasicDetailsCb(req,res,items){
  logger.logger.debug('getUserBasicDetailsCb() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    //getUserProfileMain(req,res,items);

    res.statusCode = 200;
    res.statusMessage = 'ok';
    //send some token
    var body = {
        summary: items[0].summary,
        experiences: items[0].experiences,
        educations: items[0].educations,
        contributions: items[0].contributions,
        projects: items[0].projects,
        achievements: items[0].achievements
    }
    res.write(JSON.stringify(body));
    //res.write(JSON.stringify(items));
    res.end();

  }
  else {
    res.statusCode = 400;
    res.statusMessage = 'User with UID \'' + req.cookies.UID + '\' does not exist!';
    res.end();
  }
}
function brUserBasicDetailsSet(req,res){
  mongoSetBasicDetails(req,res);
}

function mongoSetBasicDetails(req,res){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' mongoSetBasicDetails() Enter...');
  //encrypth ... then match...
    MongoClient.connect(dbConfig.url, function(err, client) {
        const col = client.db(dbConfig.dbName).collection('UserBasicDetails');
        //validation,safety checks : sess cookies check
        try {
          col.update({
            _id: {
              UID: req.cookies.UID
            }}, {$set:
              {summary: req.body.summary,
               experiences: req.body.experiences,
               educations: req.body.educations,
               contributions: req.body.contributions,
               projects: req.body.projects,
               achievements: req.body.achievements
             }
          },
        { upsert : true }
      );

          apiutils.brSend200Sync(req,res);
        } catch (e) {
          apiutils.brSend400Sync(req,res, msg=e);
        }
    });

}


function brUserBasicDataSet(req,res){
  mongoSetBasicData(req,res);
}

function mongoSetBasicData(req,res){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' mongoSetBasicData() Enter...');
  //encrypth ... then match...
    MongoClient.connect(dbConfig.url, function(err, client) {
        const col = client.db(dbConfig.dbName).collection('UserBasicData');
        //validation, safety checks : sess cookies check
        try {
          col.update({
            _id: {
              UID: req.cookies.UID
            }}, {$set:
              {firstname: req.body.fname,
               lastname: req.body.lname,
               sex: req.body.sex,
               location: req.body.location,
               title: req.body.title
             }

          },
        { upsert : true }
      );

          apiutils.brSend200Sync(req,res);
        } catch (e) {
          apiutils.brSend400Sync(req,res, msg=e);
        }
    });

}


function mongoSetBasicData(req,res){
  logger.logger.debug( 'Req Id: '+req.reqId+  ' mongoSetBasicData() Enter...');
  //encrypth ... then match...
    MongoClient.connect(dbConfig.url, function(err, client) {
        const col = client.db(dbConfig.dbName).collection('UserBasicData');
        //safety checks : sess cookies check
        try {
          col.update({
            _id: {
              UID: req.cookies.UID
            }}, {$set:
              {firstname: req.body.fname,
               lastname: req.body.lname,
               sex: req.body.sex,
               location: req.body.location,
               title: req.body.title
             }

          },
        { upsert : true }
      );

          apiutils.brSend200Sync(req,res);
        } catch (e) {
          apiutils.brSend400Sync(req,res, msg=e);
        }
    });

}


function brUserBasicDataGet(req,res){
  mongoGetUserBasicData(req,res,getUserBasicDataCb);
}

function mongoGetUserBasicData(req,res,callback) {
  //logger.logger.debug('mongoLoginUser() req.body.useremail:', req.body.useremail);
  if (req.cookies.useremail && req.cookies.useremail.length > 0 && req.cookies.sessionId && req.cookies.sessionId.length > 0 &&
  req.cookies.sessAuthId && req.cookies.sessAuthId.length > 0 ){
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserBasicData');
      col.find({
        _id: {
          UID: req.cookies.UID
        }
      }).toArray(function(err, items) {
        callback(req,res,items);
        client.close();
      });
    }
    catch (e) {
      handleException("mongoGetUserBasicData",e,req,res);
    }
  });
  }
  else{
    res.statusCode = 400;
    res.statusMessage = 'Email \'' + req.cookies.useremail + '\' , client user cookies are null, fetch failed!';
    res.end();
  }
};

function getUserBasicDataCb(req,res,items){
  logger.logger.debug('getUserBasicDataCb() items:'+ JSON.stringify(items)+ ', items.length > 0: '+ (items.length > 0).toString());
  if (items.length > 0) {
    //getUserProfileMain(req,res,items);

    res.statusCode = 200;
    res.statusMessage = 'ok';
    //send some token
    var body = {
      useremail: req.cookies.useremail,
      firstname: items[0].firstname,
      lastname: items[0].lastname,
      sex: items[0].sex,
      location: items[0].location,
      title: items[0].title,
    }
    res.write(JSON.stringify(body));
    //res.write(JSON.stringify(items));
    res.end();

  }
  else {
    res.statusCode = 400;
    res.statusMessage = 'User with UID \'' + req.cookies.UID + '\' does not exist!';
    res.end();
  }
}

function brDelUserProfileImage(req,res){
  var userId            = req.cookies.UID;
  var profileImagePath  = brandConfig.brUserDataPath + '/users/' + userId + '/profile/img/' + brandConfig.brProfilePicName;

  try{
    fs.unlinkSync(profileImagePath);
    apiutils.brSend200Sync(req,res);
  }
  catch (e) {
    apiutils.brSend400Sync(req,res, msg=e);
  }
}
function brSetUserProfileImage(req,res){
  var userId            = req.cookies.UID;
  var profileImagePath  = brandConfig.brUserDataPath + '/users/' + userId + '/profile/img/' + brandConfig.brProfilePicName;
  var img               = req.body.img;
  //fs.writeFileSync(profileImagePath, img, {flag: "w"});
  //apiutils.brSend200Sync(req,res);
  var writeStream       = fs.createWriteStream(profileImagePath);
  // This pipes the POST data to the file
  req.pipe(writeStream);

  // After all the data is saved, respond with a simple html form so they can post more data
  req.on('end', function () {
    apiutils.brSend200Sync(req,res);
  });

  writeStream.on('error', function (err) {
    logger.logger.error("brSetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(req.userId)+", Error in writeStream... "+JSON.stringify(err))
    apiutils.brSend400Sync (req,res, msg=err)
  });

  /*fs.writeFile(profileImagePath, img, (err) => {
  if (err) {
    //throw err;
    brSend400Sync (req,res, msg=err)
  }
  else{
    apiutils.brSend200Sync(req,res);
    console.log('The file has been saved!');
  }

});*/
}

function brGetUserProfileImage(req,res){
  var userId = req.cookies.UID;
  //logger.logger.debug("brGetUserProfileImage(): reqId: ", req.reqId, ", Begin...");
  logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+", Begin...");
  //get user folder path
  var profileImagePath = brandConfig.brUserDataPath + '/users/' + userId + '/profile/img/' + brandConfig.brProfilePicName;
  logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+" profileImagePath: "+profileImagePath);
  var type = brandConfig.mime[path.extname(profileImagePath).slice(1)] || 'text/plain';
  logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+" type: "+type);
  //read image
  var s = fs.createReadStream(profileImagePath);
    s.on('open', function () {
        res.set('Content-Type', type);
        res.statusCode = 200;
        res.statusMessage = 'ok';
        s.pipe(res);
        //res.end();
    });
    s.on('error', function () {
        res.set('Content-Type', 'text/plain');
        res.status(404).end('Not found');
    });
  logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+", End...");
}

function brIsUserProfileImageSet(req,res){
  //verify credentials
  var userId = '';
  if (req.url.split('?')[1]){
    if (req.url.split('?')[1].split('&')[0].split('=')[0] == 'UID'){
      userId = req.url.split('?')[1].split('&')[0].split('=')[1]
    }
  }
  //var userId = req.url.split('?')[1].split('=');
  logger.logger.debug("brIsUserProfileImageSet(): reqId: ", req.reqId, ", Begin... userId: ", userId);
  //logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+", Begin...");
  //get user folder path
  var profileImagePath = brandConfig.brUserDataPath + '/users/' + userId + '/profile/img/' + brandConfig.brProfilePicName;
  logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+" profileImagePath: "+profileImagePath);
  if (fs.existsSync(profileImagePath)) {
    apiutils.brSend200Sync(req,res);
  }
  else{
    logger.logger.error("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+" profileImagePath: "+profileImagePath + 'file not found!');
    apiutils.brSend404Sync(req,res);
  }
  //var type = brandConfig.mime[path.extname(profileImagePath).slice(1)] || 'text/plain';
  //logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+" type: "+type);
  //read image
  /*var s = fs.createReadStream(profileImagePath);
    s.on('open', function () {
        res.set('Content-Type', type);
        res.statusCode = 200;
        res.statusMessage = 'ok';
        s.pipe(res);
        //res.end();
    });
    s.on('error', function () {
        res.set('Content-Type', 'text/plain');
        res.status(404).end('Not found');
    });*/
  logger.logger.debug("brGetUserProfileImage(): reqId: "+req.reqId+ ", UID: "+JSON.stringify(userId)+", End...");
}

function handleException(func_name,e,req,res){
  errmsg = "In " + func_name + "(), exception caught: " + e;
  logger.logger.debug(errmsg);
  //>> log to file
  logger.logger.debug("Sending 500 Internal Server Error");
  res.statusCode = 500;
  res.statusMessage = "500 Internal Server Error Occurred";
  res.write('this is body');
  res.end();
}
function handleException400(func_name,e,req,res){
  errmsg = "In " + func_name + "(), exception caught: " + e;
  logger.logger.debug(errmsg);
  logger.logger.debug("Sending 400 Internal Server Error");
  res.statusCode = 400;
  res.statusMessage = "400 Internal Server Error Occurred";
  res.write('this is body');
  res.end();
}
function loggerWrapper(logmsg){
  logger.logger.debug(logmsg);
}

module.exports = {
  brGetUserProfileImage, brIsUserProfileImageSet, brSetUserProfileImage, brDelUserProfileImage, brUserBasicDataSet, brUserBasicDataGet, brUserBasicDetailsSet, brUserBasicDetailsGet
}
