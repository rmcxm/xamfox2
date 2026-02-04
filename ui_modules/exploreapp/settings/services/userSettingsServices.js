//import Cookies from 'universal-cookie';
//const cookies = new Cookies();
export const userSettingsServices = {
  brSaveTheme
};

function brSaveTheme(uid,theme){
  const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          theme: theme
       })
  };
  //console.log("In userProfileServices:brSaveUserBasicData() ... ", uid, fname, lname, sex, location, title);
  return fetch('/user/settings/saveTheme?UID='+uid, requestOptions).then(handleResponse);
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
