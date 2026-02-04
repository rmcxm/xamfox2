var tobiasFunke = function(mX, mY) {
    //right click menu
    $("#rightClickMenu").remove();
    $("body").append("<div id='rightClickMenu' oncontextmenu='return false;' ><ul oncontextmenu='return false;' ><li oncontextmenu='return false;' >View Document In New Tab</li><li oncontextmenu='return false;' >Copy To Folder</li><li oncontextmenu='return false;' >Move To Folder</li><li oncontextmenu='return false;' >Rename</li><li oncontextmenu='return false;' >Delete</li></ul></div>");
    
    var wW = $(window).width(),
        wH = $(window).height();
        
    if (mX >= (wW - 230)) {
        $("#rightClickMenu").css({
            left: mX - 220
        });
    } else {
        $("#rightClickMenu").css({
            left: mX
        });
    }
    
    if (mY >= (wH - 249)) {
        $("#rightClickMenu").css({
            top: mY - 239
        });
    } else {
        $("#rightClickMenu").css({
            top: mY
        });
    }
};

$(document).mousedown(function(event) {
  $(window).unbind("resize");
  switch (event.which) {
    case 1:
      $("#rightClickMenu").remove();
      break;
    case 2:
      break;
    case 3:
      mX = event.pageX;
      mY = event.pageY;
      tobiasFunke(mX, mY);
      break;
  }
});

$(document).ready(function() {
  var wW = $(window).width();
  tobiasFunke( (wW/2) - 110, 300 );
});