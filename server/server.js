var express = require('express');
var helmet = require('helmet');
var path  = require('path');
var React = require('react');
var createStore = require('redux');
var http = require('http');
var https = require('https');
var fs = require('fs');
var Ddos = require('ddos');
var Provider = require('react-redux');
var router = require('./code/handlers.js');
var bodyParser = require('body-parser');
const cookiesMiddleware = require('universal-cookie-express');
var cookieParser = require('cookie-parser');
var logger = require("./code/module/logger/logger.js");
//var express_logger = require('express-logger-unique-req-id');
//var privateKey  = fs.readFileSync('sslcert/server.key', 'utf8');
//var certificate = fs.readFileSync('sslcert/server.csr', 'utf8');
//openssl req -x509 -newkey rsa:2048 -keyout keytmp.pem -out cert.pem -days 365
//openssl rsa -in keytmp.pem -out key.pem
var privateKey  = fs.readFileSync('sslcert/key.pem');
var certificate = fs.readFileSync('sslcert/cert.pem');

var credentials = {key: privateKey, cert: certificate};
var app = express();
app.use(express.static('public'));
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'", " * http://* https://fonts.googleapis.com/ https://fonts.gstatic.com/ 'unsafe-inline'" ],
    styleSrc: ["'self'", "* 'maxcdn.bootstrapcdn.com'  "],
    fontSrc: ["'self'", "data: fonts.gstatic.com"],
    imgSrc: ["'self'", "* data: https:"]
  }
}));

/*app.get('*.js.gz', function (req, res, next) {
  res.set('Content-Encoding', 'gzip');
  res.set('Content-Type', 'application/javascript');
  next();
});
app.get('*.css.gz', function (req, res, next) {
  res.set('Content-Encoding', 'gzip');
  res.set('Content-Type', 'text/css');
  next();
});*/
//express_logger.initializeLogger(app);
app
  .use(cookiesMiddleware());
  /*.use(function(req, res) {
    // get the user cookies using universal-cookie
    console.log('cookie at server:',req.universalCookies.get('useremail'));
  });*/
app.use(cookieParser());
var ddos = new Ddos({burst:10, limit:15})
app.use(ddos.express);
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));
// parse application/json
app.use(bodyParser.json());
app.use('/', router);
//app.use('/blog', router);
var httpsServer = https.createServer(credentials, app);
httpsServer.listen(44333, function(){
  var host = httpsServer.address().address;
  var port = httpsServer.address().port;
  logger.logger.info('Examfox https server listening at http://'+ host+':'+ port);
});
/*var httpServer = http.createServer(app);
httpServer.listen(3001, function(){
  var host = httpServer.address().address;
  var port = httpServer.address().port;
  console.log('Examfox http server listening at http://%s:%s', host, port);
});*/

/*var server = app.listen(3000,function(){
  var host = server.address().address;
  var port = server.address().port;
  console.log('Examfox server listening at http://%s:%s', host, port);
});*/
