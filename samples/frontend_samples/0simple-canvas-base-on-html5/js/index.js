var ProjectList=[];
function Canvas(domid){
	var canvasobj=this;
	this.canvas=document.getElementById(domid);
	this.canvas.width=screen.width-40;
	this.canvas.height=screen.height-100;
	this.Context=this.canvas.getContext('2d');
	this.mouse={x:0,y:0};
	this.Brush=new Brush(this.Context,0,0);
	this.Saved=false;
	this.Data={
		filename:"Untitled",
		thum:"",
		background:"",
		content:"",
		createdate:new Date(),
		lastmodify:new Date()
	};
	
	this.SetBackground=function(img){
		$("#"+domid).css("background-image","url(data:image/jpg;base64,"+img+")");
		$("#"+domid).data().backgroundimg=img;
	};
	
	this.ExtandHeight=function(height){
		var buffer=document.createElement("canvas");
		buffer.width=canvasobj.canvas.width;
		buffer.height=canvasobj.canvas.height;
		var bufferCtx=buffer.getContext('2d');
		bufferCtx.drawImage(canvasobj.canvas,0,0);
		canvasobj.canvas.height+=height;
		canvasobj.Context.drawImage(buffer,0,0);
	};
	
	this.Clear=function(){
		canvasobj.canvas.width=screen.width-40;
		canvasobj.canvas.height=screen.height-100;
		canvasobj.Context.clearRect(0,0,canvasobj.canvas.width,canvasobj.canvas.height);
		canvasobj.Data.filename="Untitled";
		canvasobj.Data.thum="";
		canvasobj.Data.background="";
		canvasobj.Data.content="";
		canvasobj.Data.createdate=new Date();
		canvasobj.Data.lastmodify=new Date();
	};
	
	this.DownloadPngImage=function(){
		var buffer=document.createElement("canvas");
		buffer.width=canvasobj.canvas.width;
		buffer.height=canvasobj.canvas.height;
		var bufferCtx=buffer.getContext('2d');
		//draw background
		var imageObj = new Image();
		imageObj.onload = function() {
			var pattern = bufferCtx.createPattern(imageObj, 'repeat');
			bufferCtx.rect(0, 0, buffer.width, buffer.height);
			bufferCtx.fillStyle = pattern;
			bufferCtx.fill();
			
			//draw front
			bufferCtx.drawImage(canvasobj.canvas,0,0);
			
			//save as png img
				buffer.toBlob(function (blob) {
					saveAs(blob, "exported_image.png");
				}, "image/png");
			
		};
		imageObj.src ="data:image/jpg;base64,"+ $("#"+domid).data().backgroundimg;
		
	}
	
	this.Load=function(data){
		canvasobj.Data=data;
		var img=new Image();
		img.onload=function(){
			canvasobj.canvas.width=img.width;
			canvasobj.canvas.height=img.height;
			canvasobj.Context.clearRect(0,0,canvasobj.canvas.width,canvasobj.canvas.height);
			canvasobj.Context.drawImage(img,0,0);
			canvasobj.SetBackground(data.background);
		};
		img.src=data.content;
	};
	
	this.Save=function(){
		if(canvasobj.Data.filename=="Untitled" && canvasobj.Data.thum=="" && canvasobj.Data.content==""){ //new document
			var filename=prompt("Please input a name:");
			if(filename==""){
				alert("Name can not be empty!");
				return false;
			}
			//update canvasobj.Data
			canvasobj.Data.filename=filename;
			canvasobj.Data.background=$(myCanvas.canvas).data().backgroundimg;
			canvasobj.Data.content=myCanvas.canvas.toDataURL();
			resizeImage(canvasobj.Data.content, 120, 120, function(url,f){
				canvasobj.Data.thum=url;
				if(ProjectList==null || ProjectList.length==0){
					ProjectList=[];
					ProjectList.push(canvasobj.Data);
				}
				else
				{
					ProjectList.push(canvasobj.Data);
				}
				localStorage.setItem("magicnote",JSON.stringify(ProjectList));
				canvasobj.Saved=true;
			}, canvasobj.Data);
			
		}
		else //exist document
		{
			$.each(ProjectList,function(i,n){
				if(n.filename==canvasobj.Data.filename){
					n.content=myCanvas.canvas.toDataURL();
					n.background=$(myCanvas.canvas).data().backgroundimg;
					resizeImage(n.content, 120, 120, function(url,f){
						n.thum=url;
						localStorage.setItem("magicnote",JSON.stringify(ProjectList));
						canvasobj.Saved=true;
					}, n);
				}
			});
		}
	};
	
	this.mouseDown=function(e){
		var xy=canvasobj.ev_canvas(e);
		canvasobj.mouse.x=xy.x;
		canvasobj.mouse.y=xy.y;
		canvasobj.Brush.x=canvasobj.mouse.x;
		canvasobj.Brush.y=canvasobj.mouse.y;
		canvasobj.Brush.StartStroke();
	};
	
	this.mouseMove=function(e){
		var xy=canvasobj.ev_canvas(e);
		canvasobj.mouse.x=xy.x;
		canvasobj.mouse.y=xy.y;
		canvasobj.Brush._latest.x=canvasobj.mouse.x;
		canvasobj.Brush._latest.y=canvasobj.mouse.y;
		if(canvasobj.Brush._isStroke){
			canvasobj.Saved=false;
		}
		canvasobj.Brush.render();
	};
	
	this.mouseUp=function(e){
		var xy=canvasobj.ev_canvas(e);
		canvasobj.mouse.x=xy.x;
		canvasobj.mouse.y=xy.y;
		canvasobj.Brush.EndStroke();
	};
	
	this.ev_canvas=function(ev) {
		if (false) {
			ev._x = ev.touches[0].clientX;
			ev._y = ev.touches[0].clientY; // CH: Is there a better way to do this?
		}
		else if (ev.layerX || ev.layerX == 0) { // Firefox
			ev._x = ev.layerX;
			ev._y = ev.layerY;
		}
		else if (ev.offsetX || ev.offsetX == 0) { // Opera
			ev._x = ev.offsetX;
			ev._y = ev.offsetY;
		}

		ev._x = ev._x + 0.5;
		return {x:ev._x,y:ev._y};
	};
	this.canvas.addEventListener("mousedown",canvasobj.mouseDown,false);
	this.canvas.addEventListener("mousemove",canvasobj.mouseMove,false);
	this.canvas.addEventListener("mouseup",canvasobj.mouseUp,false);
}

function Brush(ctx,x,y){
	var brushObj=this;
	this.Name="pencil";
	this.Color={r:0,g:0,b:0,a:0};
	this.Opacity=1;
	this.Size=1;
	this.DrawMode="source-over";
	this.LineJoin="round";
	this.LineCap="round";
	this.InkAmount=0;
	this.ShadowBlur=0.5;
	this.ShadowColor="#000000";
	this.SplashRange=0;
	this.SplashInkSize=0;
	this._currentLineWidth=1;
	this._strokeId=null;
	this._isStroke=false;
	this._strokeRenderCount=0;
	this._hairs=null;
	this._latest={x:0,y:0};
	
	this.x=x;
	this.y=y;
	
	this.StartStroke=function(){
		brushObj.resetTip();
        brushObj._strokeId = new Date().getTime();
        brushObj._isStroke = true;
	};
	this.EndStroke=function() {
		brushObj._isStroke = false;
        brushObj._strokeRenderCount = 0;
        brushObj._strokeId = null;
    };
	
	this.resetTip=function() {
		var hairs = brushObj._hairs = [];
        var inkAmount = brushObj.InkAmount;
        var hairNum = brushObj.Size * 10;
            
        var range = brushObj.Size / 4;
        var rx, ry, c0, x0, y0;
        var c = random(Math.PI * 4), cv, sv, x, y;
            
        for (var i = 0, r; i < hairNum/3; i++) {
			rx = random(range);
            ry = rx / 4;
            c0 = random(Math.PI * 4);
            x0 = rx * Math.sin(c0);
            y0 = ry * Math.cos(c0);
            cv = Math.cos(c);
            sv = Math.sin(c);
			x = brushObj.x;
			y = brushObj.y;
            hairs[i] = new Hair(x, y, brushObj);
        }
            
        //this.color.h += 140;
    };
	
	this.render=function() {
		brushObj._strokeRenderCount++;
        if (!brushObj._latest) {
			brushObj._latest = { x: brushObj.x, y: brushObj.y };
        } else {
			//brushObj._latest.x = brushObj.x;
            //brushObj._latest.y = brushObj.y;
        }
        
            
        var dx = brushObj._latest.x-brushObj.x ;
        var dy = brushObj._latest.y-brushObj.y ;
        var dist = brushObj._latestStrokeLength = Math.sqrt(dx * dx + dy * dy);
        var hairs = brushObj._hairs;
        var i, len;
            
        for (i = 0, len = hairs.length; i < len; i++) {
			hairs[i].update(dx, dy, dist,brushObj);
        }
            
        if (brushObj._isStroke) {
            for (i = 0, len = hairs.length; i < len; i++) {
				hairs[i].draw(ctx);
            }
        }
		brushObj.x=brushObj._latest.x;
		brushObj.y=brushObj._latest.y;
    };
	
	this.Change=function(type){
		switch(type){
			case "pencil":
				myCanvas.Brush.Name="pencil";
				myCanvas.Brush.Opacity=0.8;
				myCanvas.Brush.Size=1;
				myCanvas.Brush.DrawMode="source-over";
				myCanvas.Brush.LineJoin="round";
				myCanvas.Brush.LineCap="round";
				myCanvas.Brush.InkAmount=1;
				myCanvas.Brush.ShadowBlur=2;
				myCanvas.Brush.ShadowColor="#000000";
				myCanvas.Brush.SplashRange=0;
				myCanvas.Brush.SplashInkSize=0;
				$("#myCanvas").css("cursor","url(http://wangweiqiang.net/demo/MagicNote/images/pencil-cursor.png) 0 0,auto")
				break;
			case "quill":
				myCanvas.Brush.Name="quill";
				myCanvas.Brush.Opacity=1;
				myCanvas.Brush.Size=1;
				myCanvas.Brush.DrawMode="source-over";
				myCanvas.Brush.InkAmount=5;
				myCanvas.Brush.ShadowBlur=2;
				myCanvas.Brush.ShadowColor="#000000";
				myCanvas.Brush.SplashRange=2;
				myCanvas.Brush.SplashInkSize=2;
				$("#myCanvas").css("cursor","url(http://wangweiqiang.net/demo/MagicNote/images/quill-cursor.png) 0 0,auto")
				break;
			case "highlightmarker":
				myCanvas.Brush.Name="highlightmarker";
				myCanvas.Brush.Opacity=0.005;
				myCanvas.Brush.Size=40;
				myCanvas.Brush.DrawMode="source-over";
				myCanvas.Brush.InkAmount=50;
				myCanvas.Brush.ShadowBlur=50;
				myCanvas.Brush.SplashRange=20;
				myCanvas.Brush.SplashInkSize=20;
				$("#myCanvas").css("cursor","url(http://wangweiqiang.net/demo/MagicNote/images/highlightmarker-cursor.png) 0 0,auto");
				break;
			case "ereaser":
				myCanvas.Brush.Name="ereaser";
				myCanvas.Brush.Opacity=1;
				myCanvas.Brush.Size=20;
				myCanvas.Brush.DrawMode="destination-out";
				myCanvas.Brush.LineJoin="round";
				myCanvas.Brush.LineCap="round";
				myCanvas.Brush.InkAmount=0;
				myCanvas.Brush.ShadowBlur=0;
				myCanvas.Brush.ShadowColor="#000000";
				myCanvas.Brush.SplashRange=0;
				myCanvas.Brush.SplashInkSize=0;
				$("#myCanvas").css("cursor","url(http://wangweiqiang.net/demo/MagicNote/images/eraser-cursor.png) 0 0,auto")
				break;
			case "coordinate":
				gPenMode="coordinate";
				$("#myCanvas").css("cursor","url(http://wangweiqiang.net/demo/MagicNote/images/chart_xy.png) 0 0,auto")
				break;
		}
	};
	this.resetTip();
}

function Hair(x, y, brush) {
    this.x = x || 0;
    this.y = y || 0;
	this.brush=brush;
    
    this._latest = { x: this.x, y: this.y };
}

Hair.prototype = {
    update: function(strokeX, strokeY, strokeLength,brush) {
		this._latest.x = this.x;
        this._latest.y = this.y;
        this.x += strokeX;
        this.y += strokeY;
		this.brush=brush;
		this.opacity=brush.Opacity;
		this.shadowblur=brush.ShadowBlur;
		this.drawmode=brush.DrawMode;
		this.name=brush.Name;
		this.linecap=brush.LineCap;
		this.linejoin=brush.LineJoin;
		switch(brush.Name){
			case "pencil":
			case "quill":
			case "highlightmarker":
				this._currentLineWidth=brush.Size* Math.min(brush.InkAmount / strokeLength, 1);
			break;
			default:
				this._currentLineWidth=brush.Size;
			break;
		}
		
    },

    draw: function(ctx) {
		ctx.save();
		line(ctx, this,this._latest, this._currentLineWidth,this.brush);
        ctx.restore();
    }
};

function line(ctx, p1, p2,lineWidth,brush) {
		ctx.shadowColor='rgba('+brush.Color.r+','+brush.Color.g+','+brush.Color.b+','+brush.Opacity+')';
		ctx.strokeStyle='rgba('+brush.Color.r+','+brush.Color.g+','+brush.Color.b+','+brush.Opacity+')';
        ctx.lineWidth = lineWidth;
		ctx.lineCap=brush.LineCap;
		ctx.lineJoin=brush.LineJoin;
        ctx.beginPath();
		ctx.moveTo(p1.x, p1.y);
		ctx.lineTo(p2.x, p2.y);
		//ctx.arcTo(p1.x + lineWidth, p1.y, p1.x + lineWidth,p1.y + lineWidth/2, lineWidth/2);
		ctx.shadowBlur=brush.ShadowBlur;
		ctx.globalCompositeOperation=brush.DrawMode
		ctx.stroke(); 
}
    
function random(max, min) {
    if (typeof max !== 'number') {
        return Math.random();
    } else if (typeof min !== 'number') {
        min = 0;
    }
    return Math.random() * (max - min) + min;
}

function hexToRgb(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function resizeImage(url, width, height, callback, file) {
  var sourceImage = new Image();
  sourceImage.onload = (function (f) {
      return function (evt) {
        var canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        if (sourceImage.width == sourceImage.height) {
          canvas.getContext("2d").drawImage(sourceImage, 0, 0, width, height);
        } else {
          minVal = Math.min(sourceImage.width, sourceImage.height);
          if (sourceImage.width > sourceImage.height) {
            canvas.getContext("2d").drawImage(sourceImage, (sourceImage.width - minVal) / 2, 0, minVal, minVal, 0, 0, width, height);
          } else {
            canvas.getContext("2d").drawImage(sourceImage, 0, (sourceImage.height - minVal) / 2, minVal, minVal, 0, 0, width, height);
          }
        }
        callback(canvas.toDataURL(), f);
      }
    })(file);

  sourceImage.src = url;
}

function switchToolBar(){
	if($(".toolbar").hasClass("show")){
		$("#colorlist").fadeOut('slow',function(){
			$(".toolbar").animate({
				left:'-42px'
			},500,function(){
				$(".toolbar").removeClass("show")
			});
		});
	}
	else
	{
		$(".toolbar").animate({
				left:'0'
			},500,function(){
				$(".toolbar").addClass("show");
			});
		
	}
}
		
function showColorList(){
	$("#colorlist").fadeToggle();
}
function showBackgroundList(){
	$("#backgroundlist").fadeToggle();
}
function showOpenDialog(){
	$("#opendialog").fadeToggle();
}

function showTools(){
	$("#tools").fadeToggle();
}
function saveImage(canvas){
	var buffer=document.createElement("canvas");
	buffer.width=canvas.width;
	buffer.height=canvas.height;
	var bufferCtx=buffer.getContext('2d');
	bufferCtx.drawImage(canvas,0,0);
	var context = canvas.getContext('2d');
	var imageObj = new Image();
	imageObj.onload = function() {
		var pattern = context.createPattern(imageObj, 'repeat');
		context.rect(0, 0, canvas.width, canvas.height);
		context.fillStyle = pattern;
		context.fill();
		canvas.getContext('2d').drawImage(buffer,0,0);
	};
	imageObj.src = gBackground;
	
	var oCanvas = document.getElementById("myCanvas");  
	Canvas2Image.saveAsPNG(oCanvas);
}

		
function open(){
	
}

var myCanvas;
		
$(function(){
	ProjectList=JSON.parse(localStorage.getItem("magicnote"));
	if(ProjectList!=null){
		var filelist="";
		$.each(ProjectList,function(i,n){
			filelist+="<li data-filename='"+n.filename+"'><img src='"+n.thum+"'  style='background-image:url(data:image/png;base64,"+n.background+")'/><br/>"+n.filename+"</li>";
		});
		$("#opendialog").html(filelist);
		$("#opendialog li").click(function(){
			var item=this;
			$.each(ProjectList,function(i,n){
				if(n.filename==$(item).data().filename){
					myCanvas.Load(n);
				}
			});
			showOpenDialog();
			
		});
	}
	myCanvas=new Canvas("myCanvas");
	myCanvas.Brush.Change('pencil');
	$("#colorlist li").click(function(){
		gColor=$(this).data().color;
		gHighLightColor=gColor;
		myCanvas.Brush.Color=hexToRgb(gColor);
		$("#selectedcolor").css("background-color",gColor);
		$("#handler span.colorshow").css("background-color",gColor);
		$("#colorlist").fadeOut();
	});
	
	$.each($("#backgroundlist li"),function(i,n){
		$(n).data().img=Background[i].bg;
		$(n).find("img").attr("src","data:image/jpg;base64,"+Background[i].thum);
	});
	$("#backgroundlist li").click(function(){
		gBackground=$(this).data().img;
		myCanvas.SetBackground(gBackground);
		$("#backgroundlist").fadeOut();
	});
	
	document.onselectstart=function(){return false;}
});