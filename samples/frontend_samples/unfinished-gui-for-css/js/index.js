$(document).ready(function(){
	
  var ae = 0; // active element
  var te = 0; // total elements
  var mode = 1 // 1>draw   2>point   3>drag
  props = new Array ('width', 'height', 'top', 'left', 'font-size'); // set output properties to loop trough
  //box-shadow 
  var bsXoff='2px '; var bsYoff='3px '; var bsBlur='2px '; var bsSpread='0px ';   

  $('#blatt').mousedown(function(e1){		
    // left click: insert new div 
    if (e1.which == 1) {
       if (mode == 1) { 
	    	 te++; ae = te;			
    		 $('.elem').removeClass('active');
         $(this).append('<div id="div'+ae+'" class="elem active" style="left:'+e1.pageX+'px; top:'+e1.pageY+'px; padding-left: 2px">'+ae+'</div>')
       } 
     }
    
		$(document).mousemove(function(e2){
       if (mode == 1) {
			   $('#div'+ae).css('width', e2.pageX - e1.pageX + 'px');
		   	 $('#div'+ae).css('height', e2.pageY - e1.pageY + 'px');
       }
       
        if(mode == 3) {
          if (e1.which == 1) { // left click
         // drag shadow
            readBoxShadow()
            
            bsXoff = parseInt(e2.pageX - e1.pageX);
            bsYoff = parseInt(e2.pageY - e1.pageY);
            var boxS = bsXoff+'px ' + bsYoff+'px ' + bsBlur+'px ' + bsSpread +'px #555 ';  
            $('#div'+ae).css('box-shadow', boxS);
            //$('#boxShadow').val(boxS);
          } 
           
          if (e1.which == 3) { // right click
            // change blur on right mouse move
            var boxShadow = $('#div'+ae).css('box-shadow');
           //rgb(85, 85, 85) 7px 0px 2px 0px  
            var arrBS = boxShadow.split(' '); 
            var xoff = arrBS[3]; var yoff = arrBS[4];
            var blur = arrBS[5].replace('px', ''); 
            var spread = arrBS[6].replace('px', '');
            
     //alert(blur); 
        
          var blur = (e2.pageX - e1.pageX) + 'px ';
          var spread = (e2.pageY - e1.pageY)  + 'px ';
          var boxS = xoff + ' ' + yoff + ' ' + blur + spread + '#555 '; 
          $('#div'+ae).css('box-shadow', boxS);          
          $('#boxShadow').val(boxS);   
         }  // end right mousebutton
  
        } // end if mode = 3
        
		 });	// end mousemove
         
       
  }); // end mousedown handler
  
  /*
  $('#blatt').scroll(function() {
   if(mode == 3) {
     // increse blur of shadow
     //alert($('#div'+ae).css('box-shadow'));
   }
  });*/ 
     
     
  $('#blatt').mouseup(function(){ 
    $(document).unbind('mousemove');
	  outputValues()
  });
   
  
  // make elemens clickable and draggable
  $('#blatt').on('click', 'div', function(){
	  $('.elem').draggable(); // ill placed!										  
	  $('.elem').removeClass('active');
	  $(this).addClass('active');
	  ae = $(this).attr('id').substring(3,30);
	  $('#displayAE').html(ae);
      outputValues()
  });
  
  
  
  
  // control buttons
  $('.buttonMode').click(function(){
	// highlight active button
	 $('.buttonMode').removeClass('buttonActive');
     $(this).addClass('buttonActive');
	
	 // set mode
	 mode = $(this).attr('mode');
	
     // change pointer class of #blatt	
  	 $('#blatt').removeClass();
	 $('#blatt').addClass('mode'+mode);
  });
   

// -------------------------------------------------------------------------
// VALUE PANEL
  
  // toggle tabs by h4 headings
  $('.panel h3').click(function(){
    var tab = $(this).next();
    tab.toggleClass('hidden');
  })
	
	// set values of input elements according to ae
	function outputValues() {
		var elem = $('#div'+ae);
		$.each( props, function() { // loop through array 'props' which declares which properties to handle
			var val = elem.css(this).replace('px','');
			$('#'+this).val(val);
	   });
    
      // handle non-standard elements
      $('#padding').val(elem.css('padding-left'));
		$('#html').val(elem.html());
	}

	// handle direct entry of values
	$('.tab input').change(function setValues(){	
	   var inp = $(this); // get correct input element
	   var attr = inp.attr('id'); // ID of element = CSS Property to change
	   $('#div'+ae).css(attr, inp.val()); // change value of element					  
    });

	
   $('.btnMinus').click(function(){	
	   var inp = $(this).next() // get correct input element
	   var attr = inp.attr('id'); // ID of element = CSS Property to change
	   var val = parseInt(inp.val()) - 1; // new value of elements property
	   $('#div'+ae).css(attr, val); // change value of element
	   inp.val(val); // change value of input tag
   });
   
   $('.btnPlus').click(function(){	
	   var inp = $(this).prev() // get correct input element
	   var attr = inp.attr('id'); // ID of element = CSS Property to change
	   var val = parseInt(inp.val()) + 1; // new value of elements property
	   $('#div'+ae).css(attr, val); // change value of element
	   inp.val(val); // change value of input tag
   });
   
   // add text
 	$('#html').blur(function(){	
	   $('#div'+ae).html($('#html').val()); // change text of element
   });

  //format according to title of button
  $('.setClassFromTitle').click(function(){
    var cla = $(this).attr('title');
    $('#div'+ae).toggleClass(cla);
  });
  
  $('.boxShadowSwitch').click(function(){
    $('#div'+ae).css({ boxShadow: '#444 '+bsXoff +bsYoff+ bsBlur + bsSpread }) 
    mode = 3;
    // set active button
    $('.buttonMode').removeClass('buttonActive');
    $('#btnDrag').addClass('buttonActive');
    
  });
  
  
  
  
  
  
  
  
  /* H E L P E R s */
  function readBoxShadow(){
      var bs = $('#div'+ae).css('box-shadow');
          bs = bs.replace('px', ''); 
    $('#boxShadow').val(bs);
           //rgb(85, 85, 85) 7px 0px 2px 0px    
       var arrBS = bs.split(' '); 
       bsXoff = arrBS[3];  
       bsYoff = arrBS[4];
       bsBlur = arrBS[5];
       bsSpread = arrBS[6];
      
  }
  
  
  
  
  
  
});