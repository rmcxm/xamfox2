var db = require("./getdbconn.js");
var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var xamfox = Schema({
      name: String
  });
UP = mongoose.model('UserProfile', xamfox);
