$(document).ready(function(){
  var toggle = false;
  
  $("#comment_btn").click(function(){
    toggle = !toggle;
    if (toggle){
      $(".comment_section").hide();
      $(".comment_section").removeClass("visible").addClass("invisible");
    } else {
      $(".comment_section").show();
      $(".comment_section").addClass("visible").removeClass("invisible");
    }
  });  
});