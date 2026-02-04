var router = require('express').Router();
var dbInit = require('../../config/db/initDb.js');
var handleURL = require('./mainbackend.js'); // this was 'handler' in app.js
//router.post('/', handleRender);
router.all('*', handleURL);
/*router.get('*', function(req, res){
  res.send('hello world');
});
router.post('*', function(req, res){
  res.send('hello world');
});*/
//console.log('Callback registered for *');
module.exports = router;
