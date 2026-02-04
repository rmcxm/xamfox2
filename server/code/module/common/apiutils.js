var dbConfig      = require("../../../../config/db/getConfig.js");
var brandConfig   = require("../../../../config/brandconfig.js");
var logger = require("../../module/logger/logger.js");

function brSend200Sync (req,res, content=''){

  res.statusCode = 200;
  res.statusMessage = 'ok';
  res.write(content);
  res.end('ok');
  logger.logger.debug( 'Req Id: '+req.reqId+  ' brSend200Sync() msg:'+ JSON.stringify(content));

}

function brSend404Sync (req,res, content=''){

  res.statusCode = 404;
  res.statusMessage = 'not found';
  res.write(content);
  res.end('ok');
  logger.logger.error( 'Req Id: '+req.reqId+  ' brSend404Sync() exeption msg:'+ JSON.stringify(content));

}

function brSend400Sync (req,res, content='', msg=''){

  res.statusCode = 400;
  res.statusMessage = 'error occured';
  res.write(content);
  res.end('ok');
  logger.logger.error( 'Req Id: '+req.reqId+  ' brSend400Sync() exeption msg:'+ JSON.stringify(msg));
}

module.exports = {
  brSend200Sync, brSend404Sync, brSend400Sync
}
