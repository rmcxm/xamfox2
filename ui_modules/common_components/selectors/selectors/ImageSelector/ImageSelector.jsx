import React from 'react';
import {connect} from 'react-redux';
import {BrowserRouter, Route, Link} from "react-browser-router";
import ReactDOM from 'react-dom';
import {withRouter} from 'react-router-dom';
import {imageSelectorActions} from '../../actions/imageSelectorActions.js';
import './styles/style.scss';
import { popupsActions } from '../../../../common_components/popups/actions/popupsActions.js';

class ImageSelector extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      visibility: false,
      file: '',
      imgOrigWidth: '',
      imgOrigHeight: '',
      isImgCropped: false,
      postUrl: ''
    }

    this.imgSelectorRef       = null;
    this.imgCropContainerRef  = null;
    this.imgContainerImgRef   = null;
    this.imgCanvasRef         = null;
    this.imgSelContainerRef   = null;
    this.inputRef             = null;
    this.handleClose          = this.handleClose.bind(this);
    this.handleReset          = this.handleReset.bind(this);
    this.handleCrop           = this.handleCrop.bind(this);
    this.handleUndo           = this.handleUndo.bind(this);
    this.handleUpload         = this.handleUpload.bind(this);
    this.handleChange         = this.handleChange.bind(this);
    this.handleOnClick        = this.handleOnClick.bind(this);
    this.wheelScroll          = this.wheelScroll.bind(this);
    this.onMouseDown          = this.onMouseDown.bind(this);
    this.onMouseUp            = this.onMouseUp.bind(this);
    this.onMouseMove          = this.onMouseMove.bind(this);

    this.pos1 = 0;
    this.pos2 = 0;
    this.pos3 = 0;
    this.pos4 = 0;
  }

  onMouseUp() {
    if (this.imgContainerImgRef){
      this.imgContainerImgRef.removeEventListener('mouseup', this.onMouseUp);
      this.imgContainerImgRef.removeEventListener('mousemove', this.onMouseMove);
      this.imgCropContainerRef.removeEventListener('mouseup', this.onMouseUp);
      this.imgCropContainerRef.removeEventListener('mousemove', this.onMouseMove);
    }
  }

  onMouseDown(e) {
    /*var {imgOrigWidth , imgOrigHeight} = this.state;
    if (!(imgOrigWidth && imgOrigHeight)){
      if(this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length > 0){
        var imgbox = this.imgContainerImgRef.getElementsByTagName('img')[0].getBoundingClientRect();
        this.setState( (state) => ({
          ...state,
          imgOrigWidth: imgbox.width,
          imgOrigHeight: imgbox.height,
        }) );
      }
    }*/

    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    this.pos3 = e.clientX;
    this.pos4 = e.clientY;
    this.imgContainerImgRef.addEventListener('mousemove', this.onMouseMove);
    this.imgCropContainerRef.addEventListener('mousemove', this.onMouseMove);
    this.imgContainerImgRef.addEventListener('mouseup', this.onMouseUp);
    this.imgCropContainerRef.addEventListener('mouseup', this.onMouseUp);
  }

  onMouseMove(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    this.pos1 = this.pos3 - e.clientX;
    this.pos2 = this.pos4 - e.clientY;
    this.pos3 = e.clientX;
    this.pos4 = e.clientY;
    // set the element's new position:
    this.imgContainerImgRef.style.top = (this.imgContainerImgRef.offsetTop - this.pos2) + "px";
    this.imgContainerImgRef.style.left = (this.imgContainerImgRef.offsetLeft - this.pos1) + "px";

    /*if ( this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length && this.imgContainerImgRef.getElementsByTagName('img')[0] && this.imgCropContainerRef ){
      var imgContainerImgRefBox  = this.imgContainerImgRef.getElementsByTagName('img')[0].getBoundingClientRect();
      var imgCropContainerRefBox = this.imgCropContainerRef.getBoundingClientRect();
      var oldtop  = this.imgContainerImgRef.getBoundingClientRect().top;
      var oldleft = this.imgContainerImgRef.getBoundingClientRect().left;
      var oldheight = this.imgContainerImgRef.getBoundingClientRect().height;
      var oldwidth = this.imgContainerImgRef.getBoundingClientRect().width;

      var deltatop  = (this.imgContainerImgRef.offsetTop - this.pos2) - oldtop;
      var deltaleft = (this.imgContainerImgRef.offsetLeft - this.pos1) - oldleft;

      console.log('onMouseMove: ', e, this.imgContainerImgRef, imgContainerImgRefBox, imgCropContainerRefBox, this.imgContainerImgRef.offsetTop, this.imgContainerImgRef.offsetLeft, this.pos2, this.pos1, parseFloat(deltatop), parseFloat(deltatop)+imgContainerImgRefBox.height, this.imgContainerImgRef.getBoundingClientRect().top, parseFloat(deltaleft), parseFloat(deltaleft)+imgContainerImgRefBox.width, parseFloat(deltatop) <= imgCropContainerRefBox.top, parseFloat(deltatop)+imgContainerImgRefBox.height >= imgCropContainerRefBox.bottom );

      if( ( deltatop + oldtop <= imgCropContainerRefBox.top && oldtop+deltatop+oldheight > imgCropContainerRefBox.bottom ) ){
        console.log('onMouseMove: ', e, imgContainerImgRefBox, imgCropContainerRefBox, this.imgContainerImgRef.offsetTop, this.imgContainerImgRef.offsetLeft, this.pos2, this.pos1 );
        this.imgContainerImgRef.style.top = (this.imgContainerImgRef.offsetTop - this.pos2) + "px";
        //this.imgContainerImgRef.style.left = (this.imgContainerImgRef.offsetLeft - this.pos1) + "px";
      }
      if( ( deltaleft+oldleft < imgCropContainerRefBox.left && oldleft+deltaleft+oldwidth > imgCropContainerRefBox.right) ){
        console.log('onMouseMove: ', e, imgContainerImgRefBox, imgCropContainerRefBox, this.imgContainerImgRef.offsetTop, this.imgContainerImgRef.offsetLeft, this.pos2, this.pos1 );
        //this.imgContainerImgRef.style.top = (this.imgContainerImgRef.offsetTop - this.pos2) + "px";
        this.imgContainerImgRef.style.left = (this.imgContainerImgRef.offsetLeft - this.pos1) + "px";
      }
    }*/
  }

  handleChange(event) {
    //const { file } = event.target;
    const { file } = this.state;
    const target = event.currentTarget;
    //console.log('handleChange: file: ', file, event.target.files);
    var fileList = event.target.files;
    //this.form.validateFields(target);
    if (fileList.length > 0){
      var fileurl = '';
      try{
        fileurl = window.URL.createObjectURL(fileList[0])
        //var inputval = this.inputRef.value;
        //var inputDel=true;
        //this.handleReset(false);
        //this.inputRef.value = inputval;

        /*this.setState( (state) => ({
          ...state,
          //file: fileurl,
          imgOrigWidth: '',
          imgOrigHeight: '',
          //isImgCropped: false
        }) );*/

        this.setState( (state) => ({
          ...state,
          file: fileurl,
          imgOrigWidth: '',
          imgOrigHeight: '',
          isImgCropped: false
        }) );

      }
      catch(err){
        const {dispatch} = this.props;
        //console.log(err);
        var msg = err.stack ? err.stack : ''
        dispatch(popupsActions.brFlashPopupAddError(msg));
      }
    }
  }
  wheelScroll(e){
  //check img topleft topright ... and compare it should be inside cropbox or don't do anything
    e.preventDefault();
    //const { imgWidth, imgHeight } = this.state;

    /*var {imgOrigWidth , imgOrigHeight} = this.state;
    if (!(imgOrigWidth && imgOrigHeight)){
      if(this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length > 0){
        var imgbox = this.imgContainerImgRef.getElementsByTagName('img')[0].getBoundingClientRect();
        this.setState( (state) => ({
          ...state,
          imgOrigWidth: imgbox.width,
          imgOrigHeight: imgbox.height,
        }) );
      }
    }*/

    var w = '', h = '';
    //console.log('wheelScroll: ', e);
    if ( this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length && this.imgContainerImgRef.getElementsByTagName('img')[0] && this.imgCropContainerRef ){
      var imgContainerImgRefBox  = this.imgContainerImgRef.getElementsByTagName('img')[0].getBoundingClientRect();
      var imgCropContainerRefBox = this.imgCropContainerRef.getBoundingClientRect();


      if (! (w) ){
        w = imgContainerImgRefBox.width;
      }
      if (! (h) ){
        h = imgContainerImgRefBox.height;
      }

      var {imgOrigWidth , imgOrigHeight} = this.state;
      if (!(imgOrigWidth && imgOrigHeight )) {
        this.setState( (state) => ({
          ...state,
          imgOrigWidth: this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth,
          imgOrigHeight: this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight,
        }) );
        //console.log('imgOrigWidth:',imgOrigWidth,imgOrigHeight, w,h);
      }
      //console.log('imgOrigWidth:',imgOrigWidth,imgOrigHeight, w,h);

      if( !(imgContainerImgRefBox.top > imgCropContainerRefBox.top || imgContainerImgRefBox.left > imgCropContainerRefBox.left  || imgContainerImgRefBox.right < imgCropContainerRefBox.right || imgContainerImgRefBox.bottom < imgCropContainerRefBox.bottom ) ){
        //console.log('wheelScroll: ', e, this.imgContainerImgRef.getElementsByTagName('img')[0].getBoundingClientRect(), this.imgContainerImgRef.getElementsByTagName('img')[0].maxWidth, this.imgContainerImgRef.getElementsByTagName('img')[0].style.maxWidth, 'w:',w,h);
        if (e.wheelDelta < 0){
          w = parseFloat(w*0.99);
          h = parseFloat(h*0.99);
          //console.log('wheelScroll: w:',w,h);
        }
      }

      if(e.wheelDelta > 0){
         w = parseFloat(w*1.01);
         h = parseFloat(h*1.01);
       }
       //imgContainerImgRefBox.width = w;
       //imgContainerImgRefBox.height = h;
       if(this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length > 0){
         this.imgContainerImgRef.getElementsByTagName('img')[0].width = w;
         this.imgContainerImgRef.getElementsByTagName('img')[0].height = h;
       }

    }

    /*this.setState( (state) => ({
        ...state,
        imgWidth: w,
        imgHeight: h
    }) );*/
  }
  handleReset(inputDel=true){
    this.setState( (state) => ({
        ...state,
        file: '',
        imgOrigWidth: '',
        imgOrigHeight: '',
        isImgCropped: false,
    }) );
    if (this.imgSelContainerRef.contains(this.imgCanvasRef)) {
      this.imgSelContainerRef.removeChild(this.imgCanvasRef);
    }
    //console.log('handleReset:',this.inputRef.value, this.inputRef.textContent, this.state.imgOrigWidth, this.state.imgOrigHeight);
    if (inputDel){
      this.inputRef.value = "";
    }
  }

  handleOnClick(inputDel=true){
    this.setState( (state) => ({
        ...state,
        file: '',
        imgOrigWidth: '',
        imgOrigHeight: '',
        isImgCropped: false,
    }) );
    if (this.imgSelContainerRef.contains(this.imgCanvasRef)) {
      this.imgSelContainerRef.removeChild(this.imgCanvasRef);
    }
    //console.log('handleReset:',this.inputRef.value, this.inputRef.textContent, this.state.imgOrigWidth, this.state.imgOrigHeight);
    if (inputDel){
      this.inputRef.value = "";
    }
  }

  handleUndo(){
    const {imgOrigWidth, imgOrigHeight} = this.state;
    this.setState( (state) => ({
        ...state,
        //imgOrigWidth: '',
        //imgOrigHeight: '',
        isImgCropped: false,
    }) );

    if (this.imgSelContainerRef.contains(this.imgCanvasRef)) {
      this.imgSelContainerRef.removeChild(this.imgCanvasRef);
    }

    //console.log('imgOrigWidth:',imgOrigWidth,imgOrigHeight);
    if(this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length > 0 && imgOrigWidth && imgOrigHeight){
      this.imgContainerImgRef.getElementsByTagName('img')[0].width = imgOrigWidth;
      this.imgContainerImgRef.getElementsByTagName('img')[0].height = imgOrigHeight;
    }

  }
  handleCrop(){
    //var canvas  = document.getElementById("mycanvas");
    //var image   = canvas.toDataURL("image/png");
    if ( this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length && this.imgContainerImgRef.getElementsByTagName('img')[0] && this.imgCropContainerRef ){
      var imgCropContainerRefBox  = this.imgCropContainerRef.getBoundingClientRect();
      var imgContainerImgRefBox   = this.imgContainerImgRef.getElementsByTagName('img')[0].getBoundingClientRect();
      this.imgCanvasRef = document.createElement('canvas');
      this.imgCanvasRef.width = '410';
      this.imgCanvasRef.height = '410';
      var ctx = this.imgCanvasRef.getContext('2d');
      var s_x = (this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth/this.imgContainerImgRef.getElementsByTagName('img')[0].width) *(imgCropContainerRefBox.left - imgContainerImgRefBox.left);
      var s_y = (this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight/this.imgContainerImgRef.getElementsByTagName('img')[0].height) *(imgCropContainerRefBox.top - imgContainerImgRefBox.top);
      var w = (this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth/this.imgContainerImgRef.getElementsByTagName('img')[0].width)*410.0;
      var h = (this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight/this.imgContainerImgRef.getElementsByTagName('img')[0].height)*410.0;
      /*var u_x = (this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth/this.imgContainerImgRef.getElementsByTagName('img')[0].width) *(imgCropContainerRefBox.right - imgContainerImgRefBox.left );
      var u_y = (this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight/this.imgContainerImgRef.getElementsByTagName('img')[0].height) *(imgCropContainerRefBox.bottom - imgContainerImgRefBox.top );
      var u_x_l = this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth - u_x;
      var u_y_l = this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight - u_y;
      w = u_x - s_x; h = u_y - s_y;

      console.log("imgContainerImgRefBox:", imgContainerImgRefBox, "\nimgCropContainerRefBox:", imgCropContainerRefBox, this.imgContainerImgRef.getElementsByTagName('img')[0].width, this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth,
      this.imgContainerImgRef.getElementsByTagName('img')[0].height, this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight, this.imgContainerImgRef, s_x,s_y, w, h);*/

      ctx.drawImage(this.imgContainerImgRef.getElementsByTagName('img')[0],s_x,s_y,w,h,0,0,410,410);
      this.imgSelContainerRef.appendChild(this.imgCanvasRef); // adds the canvas to #someBox
      //var croppedImage = this.imgCanvasRef.toDataURL("image/jpeg");
      //var croppedImage = this.imgCanvasRef.toBlob(function(blob){}, 'image/png', 1); // JPEG at 95% quality
      this.setState( (state) => ({
          ...state,
          isImgCropped: true
          //croppedImg: croppedImage
      }) );
      //const {dispatch} = this.props;
      //dispatch(popupsActions.brFlashPopupAdd('Image Cropped! Make sure to fill whole area of the bounding box.'));
    }
  }
  handleUpload(){
    const {isImgCropped} = this.state;
    const {dispatch, postUrl} = this.props;
    var blob = ''
    if (this.imgCanvasRef){
      blob = this.imgCanvasRef.toBlob(function(blob){
        //console.log('blob:',blob);
        dispatch(imageSelectorActions.brImageSelectorUpload(isImgCropped, postUrl, blob));
      }, 'image/jpeg', 1); // JPEG at 95% quality
    }
  }

  handleClose(){
    //enable uploader flag, number of images to select(none=max), endpoint
    if(this.imgSelectorRef){
      if (!this.imgSelectorRef.classList.contains('br-image-selector-disappear')){
        this.imgSelectorRef.classList.toggle('br-image-selector-disappear');
      }
    }
    const {dispatch} = this.props;
    var url='';
    dispatch(imageSelectorActions.brImageSelectorSetVisibility(false,url));
  }
  componentDidUpdate(){
    var imgSelectorRefNode = ReactDOM.findDOMNode(this.imgSelectorRef);
    if(imgSelectorRefNode){
      if (!imgSelectorRefNode.classList.contains('br-image-selector-appear')){
        imgSelectorRefNode.classList.toggle('br-image-selector-appear');
      }
      else{
        //imgSelectorRefNode.classList.toggle('br-image-selector-appear');
        //imgSelectorRefNode.classList.toggle('br-image-selector-appear');
      }
    }

    if (this.imgContainerImgRef){
      this.imgContainerImgRef.addEventListener('wheel', this.wheelScroll);
      this.imgCropContainerRef.addEventListener('wheel', this.wheelScroll);
      this.imgContainerImgRef.addEventListener('mousedown', this.onMouseDown);
      this.imgCropContainerRef.addEventListener('mousedown', this.onMouseDown);
    }
    //console.log('componentDidUpdate: imgOrigWidth:',this.state.imgOrigWidth,this.state.imgOrigHeight);

    /*if(this.imgContainerImgRef && this.imgContainerImgRef.getElementsByTagName('img').length > 0 && ( !(this.state.imgOrigWidth && this.state.imgOrigHeight)  ) && (this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth && this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight) && this.state.file!=''){
      console.log('naturalWidth:',this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth, this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight, this.state, this.imgContainerImgRef.getElementsByTagName('img')[0].width, this.imgContainerImgRef.getElementsByTagName('img')[0].height);
      this.imgContainerImgRef.getElementsByTagName('img')[0].width = this.imgContainerImgRef.getElementsByTagName('img')[0].naturalWidth;
      this.imgContainerImgRef.getElementsByTagName('img')[0].height = this.imgContainerImgRef.getElementsByTagName('img')[0].naturalHeight;

    }*/

  }
  componentDidMount(){
  }
  componentWillUnmount(){
  }

  render() {
    const { loggedIn, visibility, postUrl } = this.props;
    const { file, isImgCropped } = this.state;

    return (
      loggedIn ?
      <div>

        { visibility && <div ref={(div) => { this.imgSelectorRef = div; }} className='br-image-selector-main-container' style={{ }}>

          <div className='common-flex-top common-flex-row common-flex-center br-image-selector-header'>
            <div className="common-flex-top" style={{width: '100%', height: '100%'}}>
              <div className="common-flex-column common-flex-left" style={{width: '100%', height: '100%'}}>
                <div className='common-flex-top common-flex-row common-flex-center br-image-selector-header-text'>
                  Select Picture
                </div>
              </div>
              <div className="common-flex-column common-flex-right br-image-selector-close-button" >
                <div className='common-flex-top common-flex-row common-flex-center' style={{width: '100%', height: '100%'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 8 8" onClick={this.handleClose}>
                    <path d="M1.41 0l-1.41 1.41.72.72 1.78 1.81-1.78 1.78-.72.69 1.41 1.44.72-.72 1.81-1.81 1.78 1.81.69.72 1.44-1.44-.72-.69-1.81-1.78 1.81-1.81.72-.72-1.44-1.41-.69.72-1.78 1.78-1.81-1.78-.72-.72z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className='common-flex-top common-flex-row common-flex-center br-image-selector-input-container-btn' >
            <input ref={(input) => { this.inputRef = input; }} className="input-file" id="profileImg" type="file" accept="image/*" onChange={this.handleChange} onClick={this.handleOnClick}/>
          </div>

          <div ref={(div) => { this.imgSelContainerRef = div; }}  className='common-flex-top common-flex-row common-flex-center' style={{width: '100%', height: '75%'}}>
          {!isImgCropped &&
          <div className='common-flex-top common-flex-row common-flex-center br-image-selector-image-container' >
            <div ref={(div) => { this.imgContainerImgRef = div; }} className='common-flex-top common-flex-row common-flex-center br-image-selector-image-container-img'>
            {file &&
              <img src={file} />
            }
            </div>

            <div ref={(div) => { this.imgCropContainerRef = div; }} className='common-flex-top common-flex-row common-flex-center br-image-selector-image-crop-container'>

            </div></div>}
          </div>


          <div className='common-flex-top common-flex-row common-flex-center br-image-selector-tips' >
            Zoom in/out, move and set the crop window on your desired selection, crop it then upload.
          </div>

          <div className='common-flex-top common-flex-row common-flex-center br-image-selector-btns' >
            <button onClick={this.handleUndo}>Undo</button>
            <button onClick={this.handleReset}>Reset</button>
            <button onClick={this.handleCrop}>Crop</button>
            <button onClick={this.handleUpload}>Upload</button>
          </div>

        </div> }

      </div>
      :
      <div></div>
    );
  }
}

function mapStateToProps(state) {
    const { loggedIn } = state.authentication;
    const { visibility, file, imgOrigWidth, imgOrigHeight, isImgCropped, postUrl } = state.imageSelectorReducer;

    return {
        loggedIn, visibility, file, imgOrigWidth, imgOrigHeight, isImgCropped, postUrl
    };
}

const connectedComponent = withRouter(connect(mapStateToProps)(ImageSelector));
export { connectedComponent as ImageSelector };
