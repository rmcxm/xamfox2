var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

/* 
 * Simple editor component that takes placeholder text as a prop 
 */
var Editor = function (_React$Component) {
  _inherits(Editor, _React$Component);

  function Editor(props) {
    _classCallCheck(this, Editor);

    var _this = _possibleConstructorReturn(this, (Editor.__proto__ || Object.getPrototypeOf(Editor)).call(this, props));

    _this.state = { editorHtml: '', theme: 'snow' };
    _this.handleChange = _this.handleChange.bind(_this);
    return _this;
  }

  _createClass(Editor, [{
    key: 'handleChange',
    value: function handleChange(html) {
      this.setState({ editorHtml: html });
    }
  }, {
    key: 'handleThemeChange',
    value: function handleThemeChange(newTheme) {
      if (newTheme === "core") newTheme = null;
      this.setState({ theme: newTheme });
    }
  }, {
    key: 'render',
    value: function render() {
      var _this2 = this;

      return React.createElement(
        'div',
        null,
        React.createElement(ReactQuill, {
          theme: this.state.theme,
          onChange: this.handleChange,
          value: this.state.editorHtml,
          modules: Editor.modules,
          formats: Editor.formats,
          bounds: '.app',
          placeholder: this.props.placeholder
        }),
        React.createElement(
          'div',
          { className: 'themeSwitcher' },
          React.createElement(
            'label',
            null,
            'Theme '
          ),
          React.createElement(
            'select',
            { onChange: function onChange(e) {
                return _this2.handleThemeChange(e.target.value);
              } },
            React.createElement(
              'option',
              { value: 'snow' },
              'Snow'
            ),
            React.createElement(
              'option',
              { value: 'bubble' },
              'Bubble'
            ),
            React.createElement(
              'option',
              { value: 'core' },
              'Core'
            )
          )
        )
      );
    }
  }]);

  return Editor;
}(React.Component);

/* 
 * Quill modules to attach to editor
 * See https://quilljs.com/docs/modules/ for complete options
 */


Editor.modules = {
  toolbar: [[{ 'header': '1' }, { 'header': '2' }, { 'font': [] }], [{ size: [] }], ['bold', 'italic', 'underline', 'strike', 'blockquote'], [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }], ['link', 'image', 'video'], ['clean']],
  clipboard: {
    // toggle to add extra line breaks when pasting HTML:
    matchVisual: false
  }
  /* 
   * Quill editor formats
   * See https://quilljs.com/docs/formats/
   */
};Editor.formats = ['header', 'font', 'size', 'bold', 'italic', 'underline', 'strike', 'blockquote', 'list', 'bullet', 'indent', 'link', 'image', 'video'];

/* 
 * PropType validation
 */
Editor.propTypes = {
  placeholder: React.PropTypes.string

  /* 
   * Render component on page
   */
};ReactDOM.render(React.createElement(Editor, { placeholder: 'Write something...' }), document.querySelector('.app'));