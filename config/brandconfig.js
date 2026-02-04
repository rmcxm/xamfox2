var path = require('path');

const domainURL = 'https://localhost:44333/';
const brandName = 'xamfox';

const logsFilePath = path.resolve(__dirname, '../logs/' );
const brProjPath = path.resolve(__dirname, '../' );
const brUserDataPath = path.resolve(brProjPath, './server/data/user/' );
const brProfilePicName = 'profileImage.jpg';
const brProfilePicFetchURL = '/user/getProfileImage';
const brProfilePicSetURL = '/user/setProfileImage';
const brProfilePicDelURL = '/user/deleteProfileImage';

var mime = {
    html: 'text/html',
    txt: 'text/plain',
    css: 'text/css',
    gif: 'image/gif',
    jpg: 'image/jpeg',
    png: 'image/png',
    svg: 'image/svg+xml',
    js: 'application/javascript'
};

const UID_length = 17;

module.exports = {
  domainURL, brandName, logsFilePath, brProjPath, brUserDataPath, brProfilePicName, mime, UID_length, brProfilePicSetURL, brProfilePicDelURL
}
