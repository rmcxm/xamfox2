import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const userProfileServices = {
    brGetUserBasicData, isUserProfileImageSet, brDelProfileImage, brSaveUserBasicData, brSaveUserBasicDetails, brGetUserBasicDetails
};

function brGetUserBasicDetails(uid) {
    const requestOptions = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
    };
    return fetch('/user/getBasicDetails?UID='+uid, requestOptions).then(handleResponse);
}
function brSaveUserBasicDetails(uid, summary, experiences, educations, contributions, projects, achievements){
  const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        summary: summary,
        experiences: experiences,
        educations: educations,
        contributions: contributions,
        projects: projects,
        achievements: achievements
     })
  };
  //console.log("In userProfileServices:brSaveUserBasicData() ... ", uid, fname, lname, sex, location, title);
  return fetch('/user/setBasicDetails?UID='+uid, requestOptions).then(handleResponse);
}

function brSaveUserBasicData(uid, fname, lname, sex, location, title){
  const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        fname: fname,
        lname: lname,
        sex: sex,
        location: location,
        title: title
     })
  };
  //console.log("In userProfileServices:brSaveUserBasicData() ... ", uid, fname, lname, sex, location, title);
  return fetch('/user/setBasicData?UID='+uid, requestOptions).then(handleResponse);
}

function brGetUserBasicData(uid) {
    const requestOptions = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        //body: JSON.stringify({  })
    };
    //console.log("In userProfileServices:getUserProfile() ... ");
    return fetch('/user/getBasicData?UID='+uid, requestOptions).then(handleResponse);
}

function isUserProfileImageSet(uid) {
  const requestOptions = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      //body: JSON.stringify({  useremail })
  };
  //console.log("In userProfileServices:isUserProfileImageSet()... ");
  return fetch('/user/isUserProfileImageSet?UID='+uid, requestOptions).then(handleResponse);
}
function brDelProfileImage(url) {
  const requestOptions = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      //body: JSON.stringify({  useremail })
  };
  //console.log("In userProfileServices:isUserProfileImageSet()... ");
  return fetch(url, requestOptions).then(handleResponse);
}

function handleResponse(response) {
  var responseCopy;
  console.log('response..........................');
  console.log(response);
  if(response.status == 200){
    return Promise.resolve(response);
  }
  console.log('response..........................');
  if (!response.ok) {
    console.log('response..........................');
    return Promise.reject(response);
  }
  return response.json();
}
