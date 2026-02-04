angular.module('shapeCreator', []).controller('shapeCreatorCtrl', function($scope){
  $scope.radius = {
    r1: {label: 'top-left-1', val: 43},
    r2: {label: 'top-right-1', val: 55},
    r3: {label: 'bottom-left-1', val: 52},
    r4: {label: 'bottom-right-1', val: 50},
    r5: {label: 'top-left-2', val: 55},
    r6: {label: 'top-right-2', val: 50},
    r7: {label: 'bottom-left-2', val: 49},
    r8: {label: 'bottom-right-2', val: 47},

  };

  $scope.w = 30;
  $scope.h = 20;

}).directive('input', function() {
  return {
    restrict: 'E',
    require: '?ngModel',
    link: function(scope, element, attrs, ngModel) {
        if ('type' in attrs && attrs.type.toLowerCase() === 'range') {
            ngModel.$parsers.push(parseFloat);
        }
    }
  }
});