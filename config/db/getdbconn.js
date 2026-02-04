var mongo = require("mongoose");
var db =
mongo.connect("mongodb://localhost:27017/xamfox", function(err, response){
   if(err){ console.log('Failed to connect to ' + db); }
   else{ console.log('Connected to db xamfox' + db); }
});
var db2 =
mongo.connect("mongodb://localhost:27017/xamfox2", function(err, response){
   if(err){ console.log('Failed to connect to xamfox2 ' + db); }
   else{ console.log('Connected to db xamfox2' + db); }
});
/*var dbconn = mongo.connection;
dbconn.on('error', console.error.bind(console, 'connection error:'));
*/

var Db = require('mongodb').Db,
    MongoClient = require('mongodb').MongoClient,
    Server = require('mongodb').Server,
    ReplSetServers = require('mongodb').ReplSetServers,
    ObjectID = require('mongodb').ObjectID,
    Binary = require('mongodb').Binary,
    GridStore = require('mongodb').GridStore,
    Grid = require('mongodb').Grid,
    Code = require('mongodb').Code,
    BSON = require('mongodb').pure().BSON,
    assert = require('assert');
var db = new Db('xamfox', new Server('localhost', 27017));

module.exports = db;
