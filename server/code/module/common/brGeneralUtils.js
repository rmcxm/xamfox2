var generator     = require('generate-password');
const uuidv4      = require('uuid/v4');
var logger        = require("../../module/logger/logger.js");



function brGenerateRandomStr( len=20, alphanumeric=true ){
  var uniqueStr = generator.generate({
      length: len,
      numbers: alphanumeric
  });
  logger.logger.info('In brGenerateRandomStr(), generated str - '+uniqueStr);
  return uniqueStr;
}

function brGenerateStrUUIDv4( ){
  var uid = uuidv4().split('-').join('');
  logger.logger.info('In brGenerateStrUUIDv4(), generated str - '+uid);
  return uid;
}



module.exports = {
  brGenerateRandomStr, brGenerateStrUUIDv4
}
