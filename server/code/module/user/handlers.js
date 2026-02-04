var user_profile_db_utils = require("./user_profile_db_utils.js");
var user_settings_db_utils = require("./user_settings_db_utils.js");

function getUserProfile(req, res) {
  user_profile_db_utils.getUserProfile(req,res);
}

function brGetUserProfileImage(req, res) {
  user_profile_db_utils.brGetUserProfileImage(req,res);
}

function brIsUserProfileImageSet(req, res) {
  user_profile_db_utils.brIsUserProfileImageSet(req,res);
}
function brSetUserProfileImage(req, res) {
  user_profile_db_utils.brSetUserProfileImage(req,res);
}

function brDelUserProfileImage(req, res) {
  user_profile_db_utils.brDelUserProfileImage(req,res);
}

function brUserBasicDataSet(req, res) {
  user_profile_db_utils.brUserBasicDataSet(req,res);
}

function brUserBasicDataGet(req, res) {
  user_profile_db_utils.brUserBasicDataGet(req,res);
}

function brUserBasicDetailsSet(req, res) {
  user_profile_db_utils.brUserBasicDetailsSet(req,res);
}

function brUserBasicDetailsGet(req, res) {
  user_profile_db_utils.brUserBasicDetailsGet(req,res);
}

function brUserSettingsSaveTheme(req, res) {
  user_settings_db_utils.brUserSettingsSaveTheme(req,res);
}


module.exports = {
  getUserProfile, brGetUserProfileImage, brIsUserProfileImageSet, brSetUserProfileImage, brDelUserProfileImage, brUserBasicDataSet, brUserBasicDataGet, brUserBasicDetailsSet, brUserBasicDetailsGet, brUserSettingsSaveTheme
}
