var mongoose      = require('mongoose');
const MongoClient = require('mongodb').MongoClient;
var dbConfig      = require("./getConfig.js");
var brandConfig   = require("../brandconfig.js")
var logger = require("../../server/code/module/logger/logger.js");



setTTLUserCred();

function setTTLUserCred(){
  mongosetTTLUserCred( setTTLUserCredCb );
}

function mongosetTTLUserCred(callback) {
  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserSessionCred');
      col.dropIndex({ "lastModifiedDate": 1}, callback );
      client.close();
    }
    catch (e) {
      handleDBException("mongosetTTLUserCred",e);
    }
  });


  MongoClient.connect(dbConfig.url, function(err, client) {
    try{
      const col = client.db(dbConfig.dbName).collection('UserSessionCred');
      col.createIndex({ "lastModifiedDate": 1}, { expireAfterSeconds: dbConfig.USER_SESSION_EXPIRY_T }, callback );
      client.close();
    }
    catch (e) {
      handleDBException("mongosetTTLUserCred",e);
    }
  });
};

function setTTLUserCredCb(args){
  logger.logger.debug("In setTTLUserCredCb(), args:"+args);
}

function handleDBException(func_name,e){
  errmsg = "In " + func_name + "(), exception caught: " + e;
  console.log(errmsg);
}
