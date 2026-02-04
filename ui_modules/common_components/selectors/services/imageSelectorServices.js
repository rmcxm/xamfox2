import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const imageSelectorServices = {
    uploadImage
};

function uploadImage(postUrl, blob) {
    //var newBlob = canvas.toBlob(function(blob){}, 'image/png', 1); // JPEG at 95% quality

    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream' },
        credentials: 'include',
        //body: JSON.stringify({ img: blob })
        body: blob
    };
    //console.log("In imageSelectorServices:uploadImage() ... ", blob);
    return fetch(postUrl, requestOptions).then(handleResponse);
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
