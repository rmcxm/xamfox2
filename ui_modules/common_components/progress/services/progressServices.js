import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const userProfileServices = {
    getUserProfile, brGetUserProfileImage
};

function getUserProfile() {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({  })
    };
    console.log("In userProfileServices:getUserProfile() ... ");
    return fetch('/user/getProfile', requestOptions).then(handleResponse);
}

function brGetUserProfileImage(useremail) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'image/jpeg' },
        credentials: 'include',
        body: JSON.stringify({  useremail })
    };
    console.log("In userProfileServices:brGetUserProfileImage() ... ");
    return fetch('/user/getProfileImage', requestOptions).then(handleResponse);
}

function handleResponse(response) {
  var responseCopy;
  console.log('response..........................');
  //responseCopy = response.clone();
  console.log(response);
  //console.log('response......................text....');
  //console.log(response.text());
  //console.log(response.body);
  //console.log(response.body.json());
  //console.log(response.json());
  //console.log(responseCopy);
  //console.log(responseCopy.json());
  //console.log(responseCopy.body);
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
