var _createClass = function () { function defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } } return function (Constructor, protoProps, staticProps) { if (protoProps) defineProperties(Constructor.prototype, protoProps); if (staticProps) defineProperties(Constructor, staticProps); return Constructor; }; }();

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (!self) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return call && (typeof call === "object" || typeof call === "function") ? call : self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function, not " + typeof superClass); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } }); if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass; }

var Animal = function (_React$Component) {
  _inherits(Animal, _React$Component);

  function Animal(props) {
    _classCallCheck(this, Animal);

    var _this = _possibleConstructorReturn(this, (Animal.__proto__ || Object.getPrototypeOf(Animal)).call(this, props));

    _this.state = {
      animationName: ''
    };
    return _this;
  }

  _createClass(Animal, [{
    key: 'clickHdl',
    value: function clickHdl() {
      var styleSheet = document.styleSheets[0];

      var animationName = 'animation' + Math.round(Math.random() * 100);

      var keyframes = '@-webkit-keyframes ' + animationName + ' {\n        10% {-webkit-transform:translate(' + Math.random() * 300 + 'px, ' + Math.random() * 300 + 'px)} \n        90% {-webkit-transform:translate(' + Math.random() * 300 + 'px, ' + Math.random() * 300 + 'px)}\n        100% {-webkit-transform:translate(' + Math.random() * 300 + 'px, ' + Math.random() * 300 + 'px)}\n    }';

      styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

      this.setState({
        animationName: animationName
      });
    }
  }, {
    key: 'render',
    value: function render() {
      var style = {
        animationName: this.state.animationName,
        animationTimingFunction: 'ease-in-out',
        animationDuration: '0.6s',
        animationDelay: '0.0s',
        animationIterationCount: 1,
        animationDirection: 'normal',
        animationFillMode: 'forwards'
      };

      return React.createElement(
        'div',
        null,
        React.createElement(
          'button',
          { type: 'button', onClick: this.clickHdl.bind(this) },
          'Animation!'
        ),
        React.createElement('div', { className: 'box', style: style })
      );
    }
  }]);

  return Animal;
}(React.Component);

React.render(React.createElement(Animal, null), document.body);
