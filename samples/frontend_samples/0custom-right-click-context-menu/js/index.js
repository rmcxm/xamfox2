$('.container').bind('contextmenu', showit).bind('click', hideit);

$('.container').append(''+
    '<div class="rightclick">'+
        '<div class="info"></div>'+
        '<div class="cover"></div>'+
    '</div>');

$('.rightclick .info').append(''+
    '<p>Code &amp; design by<br><b>SOME COMPANY</b></p>'+
    '<p>Address 123<br>Zip, City<br>Country</p>'+
    '<p>(+1) 234 567 890<br><a href="#">some@company.com</a></p>'+
    '<p><a href="#">company.com</a></p>');

function showit(_e){
    $('.rightclick').css({'display': 'block'});
    
    _l=_e.pageX-$('.banner').offset().left;
    _t=_e.pageY-$('.banner').offset().top;
    _bw=$('.banner').outerWidth();
    _bh=$('.banner').outerHeight();
    _tw=$('.rightclick .info').outerWidth();
    _th=$('.rightclick .info').outerHeight();
    
    if(_l>_bw-_tw){_l=_bw-_tw;}
    if(_t>_bh-_th){_t=_bh-_th;}
    
    $('.rightclick .info')
        .css({'left': _l+'px', 'top': _t+'px'})
        .animate({'opacity': '0'}, 0)
        .animate({'opacity': '1'}, 250);
    $('.rightclick .cover')
        .css({display: 'block'})
        .animate({'opacity': '0'}, 0)
        .animate({'opacity': '.8'}, 250);
    
    $(document).bind('click', hideit);
    _e.preventDefault();
}

function hideit(){
    $('.rightclick').children().animate({'opacity': '0'}, 150, function(){
        $(document).unbind('click', hideit);
        $('.rightclick').css({'display': 'none'});
    });
}