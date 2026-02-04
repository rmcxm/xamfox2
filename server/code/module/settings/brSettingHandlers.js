var fileUtils = require("../../module/common/brFileUtils.js");

function brGetSettingsNightMode(){
  fileUtils.fileReader.readAsDataURL(new File('./files/my-file.txt'));
}
