/*
Logger Module
*/
const { format } = require('winston');
let date = require('date-and-time');
var brandConfig   = require("../../../../config/brandconfig.js");
var winston = require('winston');
require('winston-daily-rotate-file');
//require('path');
const { combine, timestamp, label, printf } = format;

const colors = {
    debug: 'green white',
    info: 'white white',
    warn: 'magenta magenta',
    error: 'bold red red'
  }

var transportCombined = new (winston.transports.DailyRotateFile)({
    filename: getFileName(logLevel='combined'),
    dirname: brandConfig.logsFilePath,
    zippedArchive: true,
    maxSize: '2m',
    maxFiles: '2d',
    json: false,
    handleExceptions: true
  });

transportCombined.on('rotate', function(oldFilename, newFilename) {
    // do something fun
  });

var transportError = new (winston.transports.DailyRotateFile)({
    filename: getFileName(logLevel='error'),
    dirname: brandConfig.logsFilePath,
    zippedArchive: true,
    maxSize: '2m',
    maxFiles: '2d',
    level: 'error',
    json: false,
    handleExceptions: true
  });

transportError.on('rotate', function(oldFilename, newFilename) {
    // do something fun
  });

const myFormat = printf(info => {
  return `${info.timestamp} [${info.level}]: ${info.message}`;
});

winston.addColors(colors);

const logger = winston.createLogger({
  level: 'debug',
  format: winston.format.combine(
            //winston.format.colorize({ all: true }),
            winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
            myFormat
          ),
  transports: [
    //
    // - Write to all logs with level `info` and below to `combined.log`
    // - Write all logs error (and below) to `error.log`.
    //
    transportError,
    transportCombined,

    new winston.transports.Console({

      //colorize: process.stdout.isTTY,
      prettyPrint: true,
      json        : false,
      format: winston.format.combine(
                winston.format.colorize({ all: true }),
                myFormat
              ),
      handleExceptions: true
    })
  ],
  exitOnError: false

});



function getFileName(logLevel='combined'){
  //let now = new Date();
  //var dateStr = date.format(now, 'DD-MM-YYYY');
  var filename = /*dateStr + '-' +*/ logLevel /*+ '.log'*/;
  //console.log('filename: ',filename, 'path', brandConfig.logsFilePath);
  return filename;
}

module.exports = {
  logger
  }
