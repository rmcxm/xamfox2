var listPos = []; //the array stores each tool's vertical location
var listSections = [];
var active = 0;
// move the hightlight bar accroding to the choosen tool
function moveToolBar(el, index) {
    $('.mover').offset({ top: listPos[index] });
    $('#toolbar ul.items li.active').removeClass('active');
    $(el).addClass('active');
}
// detect if the content is connected to the toolbar highlight
function loadContent(el) {
    var existActiveSection = $('#tool-detail #detail-body').find('.active');
    if (existActiveSection.length > 0) {
        $(existActiveSection).removeClass('active');
    }
    $(el).addClass('active');
}
$(document).ready(function () {
    //collect list position
    var elements = $('#toolbar .items li');
    var contents = $('#tool-detail #detail-body .detail-section');
    listSections = contents;
    if (elements.length == listSections.length) {
        // assign arrays
        for (var i = 0; i < elements.length; i++) {
            var propTop = $(elements[i]).offset().top - 3;
            console.log(propTop);
            listPos.push(propTop);
        }
    }
    else {
        console.log("there is an error on the array length, check html structure");
    }
    active = 0;
    $(elements[active]).addClass('active');
    loadContent($(listSections[active]));
});
$('#toolbar ul.items li').each(function (index, el) {
    $(this).on('click', function () {
        moveToolBar(this, index);
        loadContent($(listSections[index]));
        active = index;
    });
});