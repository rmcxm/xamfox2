var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

var ContextMenu = function (_React$Component) {
    _inherits(ContextMenu, _React$Component);

    function ContextMenu() {
        var _ref;

        var _temp, _this, _ret;

        _classCallCheck(this, ContextMenu);

        for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
        }

        return _ret = (_temp = (_this = _possibleConstructorReturn(this, (_ref = ContextMenu.__proto__ || Object.getPrototypeOf(ContextMenu)).call.apply(_ref, [this].concat(args))), _this), _this.state = {
            visible: false
        }, _this._handleContextMenu = function (event) {
            event.preventDefault();

            _this.setState({ visible: true });

            var clickX = event.clientX;
            var clickY = event.clientY;
            var screenW = window.innerWidth;
            var screenH = window.innerHeight;
            var rootW = _this.root.offsetWidth;
            var rootH = _this.root.offsetHeight;

            var right = screenW - clickX > rootW;
            var left = !right;
            var top = screenH - clickY > rootH;
            var bottom = !top;

            if (right) {
                _this.root.style.left = clickX + 5 + 'px';
            }

            if (left) {
                _this.root.style.left = clickX - rootW - 5 + 'px';
            }

            if (top) {
                _this.root.style.top = clickY + 5 + 'px';
            }

            if (bottom) {
                _this.root.style.top = clickY - rootH - 5 + 'px';
            }
        }, _this._handleClick = function (event) {
            var visible = _this.state.visible;

            var wasOutside = !(event.target.contains === _this.root);

            if (wasOutside && visible) _this.setState({ visible: false });
        }, _this._handleScroll = function () {
            var visible = _this.state.visible;


            if (visible) _this.setState({ visible: false });
        }, _temp), _possibleConstructorReturn(_this, _ret);
    }

    _createClass(ContextMenu, [{
        key: 'componentDidMount',
        value: function componentDidMount() {
            document.addEventListener('contextmenu', this._handleContextMenu);
            document.addEventListener('click', this._handleClick);
            document.addEventListener('scroll', this._handleScroll);
        }
    }, {
        key: 'componentWillUnmount',
        value: function componentWillUnmount() {
            document.removeEventListener('contextmenu', this._handleContextMenu);
            document.removeEventListener('click', this._handleClick);
            document.removeEventListener('scroll', this._handleScroll);
        }
    }, {
        key: 'render',
        value: function render() {
            var _this2 = this;

            var visible = this.state.visible;


            return (visible || null) && React.createElement(
                'div',
                { ref: function ref(_ref2) {
                        _this2.root = _ref2;
                    }, className: 'contextMenu' },
                React.createElement(
                    'div',
                    { className: 'contextMenu--option' },
                    'Share this'
                ),
                React.createElement(
                    'div',
                    { className: 'contextMenu--option' },
                    'New window'
                ),
                React.createElement(
                    'div',
                    { className: 'contextMenu--option' },
                    'Visit official site'
                ),
                React.createElement(
                    'div',
                    { className: 'contextMenu--option contextMenu--option__disabled' },
                    'View full version'
                ),
                React.createElement(
                    'div',
                    { className: 'contextMenu--option' },
                    'Settings'
                ),
                React.createElement('div', { className: 'contextMenu--separator' }),
                React.createElement(
                    'div',
                    { className: 'contextMenu--option' },
                    'About this app'
                )
            );
        }
    }]);

    return ContextMenu;
}(React.Component);

ReactDOM.render(React.createElement(ContextMenu, null), document.getElementById('root'));