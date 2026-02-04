var instaOutput = document.getElementById("instaTag");

function instaRun() {
  instaOutput = document.getElementById("instaTag").value.replace(/[^\w]/gi, '');
  var feed = new Instafeed({
    get: 'tagged',
    tagName: instaOutput,
    limit: 18,
    clientId: '8e49b95ea36741deb3bd21864a94e3a8',
    accessToken: '6261698319.1677ed0.89b4b36d8ea64a29ba257424f3973f6c',
    template: '<div class="item"><a href="{{link}}"><div class="overlay"><p class="likes">{{likes}}</p></div><div class="img-wrap"><img class="instaimg" src="{{image}}" /></div></a></div>',
    resolution: 'standard_resolution',
    sortBy: 'most-liked',
    before: function() {
      instaOutput = document.getElementById("instaTag").value.replace(/[^\w]/gi, '');
      if (document.getElementById("instaTag").value === "") {
        document.getElementById("instafeed").innerHTML = "<p class='error'>There's not images with that hashtag. Try something elese like <strong>#yolo</strong></p>";
      } else {
        document.getElementById("instafeed").innerHTML = "";
      }
    },
  });
  feed.run();
  return false;
}
window.onload = function() {
  if (instaOutput.value === null || instaOutput.value === "") {
    instaOutput.value = "dribbble";
  }
  document.getElementById("instafeed").innerHTML = "";
  instaRun();
}