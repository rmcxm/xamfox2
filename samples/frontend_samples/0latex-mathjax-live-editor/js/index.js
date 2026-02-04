MathJax.Hub.Config({
  tex2jax: {inlineMath: [["$","$"],["\\(","\\)"]]},
  extensions: ["https://cs.jsu.edu/mathjax-ext/github/forminput/forminput.js"],
  styles: {
    ".MathJax_Input": { "margin": "0 2px", "width": "20px" }
  }
});


var map = {
  add: " + ",
  subtract: " - ",
  multiply: " \\cdot ",
  divide: " \\div ",
  equal: " = ",
  greater: " > ",
  less: " < ",
  "greater-weak": " \\ge ",
  "less-weak": " \\le ",
  number: "\\FormInput{id}",
  fraction: "\\frac{\\FormInput{id}}{\\FormInput{id}}",
  exponent: "\\FormInput{inputID}^{\\FormInput{id}}",
  sin: "\\sin{\\FormInput{id}}",
  cos: "\\cos{\\FormInput{id}}",
  tan: "\\tan{\\FormInput{id}}",
  cot: "\\cot{\\FormInput{id}}",
  csc: "\\csc{\\FormInput{id}}",
  sec: "\\sec{\\FormInput{id}}",
  sum: "\\sum^\\FormInput{id}_\\FormInput{id}",
  prod: "\\prod^\\FormInput{id}_\\FormInput{id}"
};

// --- Initialise Variables ---
var inputID = 0;      // Input Identifier
var inputValues = []; // Input Values
var base_input = "";
var el = document.getElementById("input");

$(function() {
  
  $( 'button' ).click(function() {
    
    var buttonID = $( this ).attr("id");        // Button Identifier
    
    while (map[buttonID].search("id") != -1) {  // Label FormInput with inputID
      map[buttonID] = map[buttonID].replace("id", inputID);
      inputID++;
      //console.log("inputID : " + inputID);   // Logging inputID incrementation
    }


    // Add new element to input
    var toAdd = "$" + map[buttonID] + "$$";
    pasteHtmlAtCaret(toAdd, el);
    MathJax.Hub.Queue(["Typeset",MathJax.Hub]);
    
    
    var LaTeX = "";
    
    MathJax.Hub.Queue(["Typeset",MathJax.Hub], function() {
      getLaTeX();
      //MathJax.Hub.Queue(["Typeset",MathJax.Hub]);
      setTimeout(function(){ 

        
        //MathJaxUpdate(getLaTeX);
        
      }, 10);
      
    });

		for (var i = 0; i <= inputID; i++) { // Update Answers
			$( '#' + i ).val(inputValues[i]);
		}
    
    
  setTimeout(function(){ 
    MathJax.Hub.Queue(["Typeset",MathJax.Hub]);
  }, 1000);
    
    MathJax.Hub.Queue(["Typeset",MathJax.Hub]);

});


$( "#input" ).change(function() {

  var value;
  var input = base_input;
  inputValues = []
  
  for (var i = 0; i <= inputID; i++) { // Save User Answers
    value = $("#" + i).val();
    inputValues.push(value);
    var regex = new RegExp(".FormInput." + i + ".");
    input = input.replace(regex, value);

  }
  

  
  $("#output").html("$$" + input + "$$");
  $("#latex").html( input );
  MathJax.Hub.Queue(["Typeset",MathJax.Hub]);

});
});



// --- functions ---

function getLaTeX(callback) {
  var LaTeX = "";
  
  $("#input script").each( function( index ) {
    
    console.log("LaTeX Partial: " +  $(this).html());
    LaTeX += $(this).html();
    
  });
  console.log("Plain LaTeX : " +  LaTeX);
  $("#input").html("$$" + LaTeX + "$$");
}

function MathJaxUpdate() {
  console.log("MathJaxUpdate");
  MathJax.Hub.Queue(["Typeset",MathJax.Hub]);
}


function setEndOfContenteditable(contentEditableElement) {
    var range, selection;
    if (document.createRange) //Firefox, Chrome, Opera, Safari, IE 9+
    {
        range = document.createRange(); //Create a range (a range is a like the selection but invisible)
        range.selectNodeContents(contentEditableElement); //Select the entire contents of the element with the range
        range.collapse(false); //collapse the range to the end point. false means collapse to end rather than the start
        selection = window.getSelection(); //get the selection object (allows you to change selection)
        selection.removeAllRanges(); //remove any selections already made
        selection.addRange(range); //make the range you have just created the visible selection
    } else if (document.selection) //IE 8 and lower
    {
        range = document.body.createTextRange(); //Create a range (a range is a like the selection but invisible)
        range.moveToElementText(contentEditableElement); //Select the entire contents of the element with the range
        range.collapse(false); //collapse the range to the end point. false means collapse to end rather than the start
        range.select(); //Select the range (make it the visible selection
    }
}

function elementContainsSelection(el) {
    var sel;
    if (window.getSelection) {
        sel = window.getSelection();
        if (sel.rangeCount > 0) {
            for (var i = 0; i < sel.rangeCount; ++i) {
                if (!isOrContains(sel.getRangeAt(i).commonAncestorContainer, el)) {
                    return false;
                }
            }
            return true;
        }
    } else if ((sel = document.selection) && sel.type != "Control") {
        return isOrContains(sel.createRange().parentElement(), el);
    }
    return false;
}

function isOrContains(node, container) {
    while (node) {
        if (node === container) {
            return true;
        }
        node = node.parentNode;
    }
    return false;
}

function pasteHtmlAtCaret(html, el) {
    var sel, range;
    if (window.getSelection) {
        // IE9 and non-IE
        sel = window.getSelection();
        if (elementContainsSelection(el)) {
            if (sel.getRangeAt && sel.rangeCount) {
                range = sel.getRangeAt(0);
                range.deleteContents();

                // Range.createContextualFragment() would be useful here but is
                // non-standard and not supported in all browsers (IE9, for one)
                var el = document.createElement("div");
                el.innerHTML = html;
                var frag = document.createDocumentFragment(),
                    node, lastNode;
                while ((node = el.firstChild)) {
                    lastNode = frag.appendChild(node);
                }
                range.insertNode(frag);

                // Preserve the selection
                if (lastNode) {
                    range = range.cloneRange();
                    range.setStartAfter(lastNode);
                    range.collapse(true);
                    sel.removeAllRanges();
                    sel.addRange(range);
                }
            } else if (document.selection && document.selection.type != "Control") {
                // IE < 9
                document.selection.createRange().pasteHTML(html);
            }
        } else {
            setEndOfContenteditable(el);
            pasteHtmlAtCaret(html, el);
        }
    }

}


// --- DEMO PURPOSES --- 
$(".MathJaxUpdate").click(function () {
  MathJaxUpdate();
});