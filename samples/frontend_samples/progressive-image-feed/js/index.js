(function() {
  var ImageFeed;

  ImageFeed = (function() {
    class ImageFeed {
      constructor(feed) {
        this.feedUrl = feed;
      }

      parse(callback) {
        return $.getJSON(this.feedUrl).done((data) => {
          this.filterImages(data);
          return callback(this.images);
        });
      }

      filterImages(data) {
        var i, item, len, ref, results;
        ref = data.items;
        results = [];
        for (i = 0, len = ref.length; i < len; i++) {
          item = ref[i];
          results.push(this.images.push(item.media.m));
        }
        return results;
      }

    };

    ImageFeed.prototype.images = [];

    ImageFeed.prototype.feedUrl = '';

    return ImageFeed;

  }).call(this);

  this.Panels = {
    feedUrl: "http://api.flickr.com/services/feeds/photos_public.gne?tags=dayton+oh&lang=en-us&format=json&jsoncallback=?",
    images: [],
    init: function() {
      this.feed = new ImageFeed(this.feedUrl);
      this.feed.parse(((images) => {
        return this.loadImages(images);
      }));
      return this.bind();
    },
    loadImages: function(images) {
      this.images = images;
      return this.loadPanels();
    },
    loadPanels: function() {
      var feedSrc, i, index;
      for (index = i = 1; i <= 100; index = ++i) {
        feedSrc = this.images[Math.floor(Math.random() * this.images.length)];
        $(".panels").append(`<div class='panel' data-src='${feedSrc}' >\n  <div class='flipper'>\n    <div class='front' />\n    <img class='back' />\n  </div>\n</div>`);
      }
      return this.loadVisibleImages();
    },
    loadVisibleImages: function() {
      var $panel, i, len, panel, ref, results;
      ref = $(".panels .panel");
      results = [];
      for (i = 0, len = ref.length; i < len; i++) {
        panel = ref[i];
        $panel = $(panel);
        results.push((($panel) => {
          var $img, src;
          $img = $panel.find("img");
          if (this.isOnScreen($panel)) {
            src = $panel.data('src');
            return $img.attr('src', src).on('load', () => {
              return this.flipPanel($panel);
            });
          }
        })($panel));
      }
      return results;
    },
    flipPanel: function($elem) {
      return $elem.toggleClass('flip');
    },
    isOnScreen: function(elem) {
      var docViewBottom, docViewTop, elemBottom, elemTop;
      docViewTop = $(window).scrollTop();
      docViewBottom = docViewTop + $(window).height();
      elemTop = $(elem).offset().top;
      elemBottom = elemTop + $(elem).height();
      return (elemBottom <= docViewBottom) && (elemTop >= docViewTop);
    },
    bind: function() {
      return $(window).scroll(() => {
        return this.loadVisibleImages();
      });
    }
  };

  $(function() {
    return Panels.init();
  });

}).call(this);

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiPGFub255bW91cz4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7QUFBQSxNQUFBOztFQUFNO0lBQU4sTUFBQSxVQUFBO01BSUUsV0FBYSxDQUFDLElBQUQsQ0FBQTtRQUNYLElBQUMsQ0FBQSxPQUFELEdBQVc7TUFEQTs7TUFHYixLQUFPLENBQUMsUUFBRCxDQUFBO2VBQ0wsQ0FBQyxDQUFDLE9BQUYsQ0FBVSxJQUFDLENBQUEsT0FBWCxDQUFtQixDQUFDLElBQXBCLENBQXlCLENBQUMsSUFBRCxDQUFBLEdBQUE7VUFDdkIsSUFBQyxDQUFBLFlBQUQsQ0FBYyxJQUFkO2lCQUNBLFFBQUEsQ0FBUyxJQUFDLENBQUEsTUFBVjtRQUZ1QixDQUF6QjtNQURLOztNQUtQLFlBQWMsQ0FBQyxJQUFELENBQUE7QUFDWixZQUFBLENBQUEsRUFBQSxJQUFBLEVBQUEsR0FBQSxFQUFBLEdBQUEsRUFBQTtBQUFBO0FBQUE7UUFBQSxLQUFBLHFDQUFBOzt1QkFBQSxJQUFDLENBQUEsTUFBTSxDQUFDLElBQVIsQ0FBYSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQXhCO1FBQUEsQ0FBQTs7TUFEWTs7SUFaaEI7O3dCQUNFLE1BQUEsR0FBUTs7d0JBQ1IsT0FBQSxHQUFTOzs7Ozs7RUFjWCxJQUFDLENBQUEsTUFBRCxHQUNFO0lBQUEsT0FBQSxFQUFTLDZHQUFUO0lBQ0EsTUFBQSxFQUFRLEVBRFI7SUFHQSxJQUFBLEVBQU0sUUFBQSxDQUFBLENBQUE7TUFDSixJQUFDLENBQUEsSUFBRCxHQUFRLElBQUksU0FBSixDQUFjLElBQUMsQ0FBQSxPQUFmO01BQ1IsSUFBQyxDQUFBLElBQUksQ0FBQyxLQUFOLENBQVksQ0FBQyxDQUFDLE1BQUQsQ0FBQSxHQUFBO2VBQVksSUFBQyxDQUFBLFVBQUQsQ0FBWSxNQUFaO01BQVosQ0FBRCxDQUFaO2FBQ0EsSUFBQyxDQUFBLElBQUQsQ0FBQTtJQUhJLENBSE47SUFRQSxVQUFBLEVBQVksUUFBQSxDQUFDLE1BQUQsQ0FBQTtNQUNWLElBQUMsQ0FBQSxNQUFELEdBQVU7YUFDVixJQUFDLENBQUEsVUFBRCxDQUFBO0lBRlUsQ0FSWjtJQVlBLFVBQUEsRUFBWSxRQUFBLENBQUEsQ0FBQTtBQUNWLFVBQUEsT0FBQSxFQUFBLENBQUEsRUFBQTtNQUFBLEtBQWEsb0NBQWI7UUFDRSxPQUFBLEdBQVUsSUFBQyxDQUFBLE1BQU8sQ0FBQSxJQUFJLENBQUMsS0FBTCxDQUFXLElBQUksQ0FBQyxNQUFMLENBQUEsQ0FBQSxHQUFnQixJQUFDLENBQUEsTUFBTSxDQUFDLE1BQW5DLENBQUE7UUFDbEIsQ0FBQSxDQUFFLFNBQUYsQ0FBWSxDQUFDLE1BQWIsQ0FBb0IsQ0FBQSw2QkFBQSxDQUFBLENBQ2EsT0FEYixDQUNxQixtR0FEckIsQ0FBcEI7TUFGRjthQVVBLElBQUMsQ0FBQSxpQkFBRCxDQUFBO0lBWFUsQ0FaWjtJQXlCQSxpQkFBQSxFQUFtQixRQUFBLENBQUEsQ0FBQTtBQUNqQixVQUFBLE1BQUEsRUFBQSxDQUFBLEVBQUEsR0FBQSxFQUFBLEtBQUEsRUFBQSxHQUFBLEVBQUE7QUFBQTtBQUFBO01BQUEsS0FBQSxxQ0FBQTs7UUFDRSxNQUFBLEdBQVMsQ0FBQSxDQUFFLEtBQUY7cUJBQ04sQ0FBQSxDQUFDLE1BQUQsQ0FBQSxHQUFBO0FBQ0QsY0FBQSxJQUFBLEVBQUE7VUFBQSxJQUFBLEdBQU8sTUFBTSxDQUFDLElBQVAsQ0FBWSxLQUFaO1VBQ1AsSUFBRyxJQUFDLENBQUEsVUFBRCxDQUFZLE1BQVosQ0FBSDtZQUNFLEdBQUEsR0FBTSxNQUFNLENBQUMsSUFBUCxDQUFZLEtBQVo7bUJBQ04sSUFBSSxDQUFDLElBQUwsQ0FBVSxLQUFWLEVBQWlCLEdBQWpCLENBQXFCLENBQUMsRUFBdEIsQ0FBeUIsTUFBekIsRUFBaUMsQ0FBQSxDQUFBLEdBQUE7cUJBQUcsSUFBQyxDQUFBLFNBQUQsQ0FBVyxNQUFYO1lBQUgsQ0FBakMsRUFGRjs7UUFGQyxDQUFBLENBQUgsQ0FBSSxNQUFKO01BRkYsQ0FBQTs7SUFEaUIsQ0F6Qm5CO0lBa0NBLFNBQUEsRUFBVyxRQUFBLENBQUMsS0FBRCxDQUFBO2FBQVcsS0FBSyxDQUFDLFdBQU4sQ0FBa0IsTUFBbEI7SUFBWCxDQWxDWDtJQW9DQSxVQUFBLEVBQVksUUFBQSxDQUFDLElBQUQsQ0FBQTtBQUNWLFVBQUEsYUFBQSxFQUFBLFVBQUEsRUFBQSxVQUFBLEVBQUE7TUFBQSxVQUFBLEdBQWEsQ0FBQSxDQUFFLE1BQUYsQ0FBUyxDQUFDLFNBQVYsQ0FBQTtNQUNiLGFBQUEsR0FBZ0IsVUFBQSxHQUFhLENBQUEsQ0FBRSxNQUFGLENBQVMsQ0FBQyxNQUFWLENBQUE7TUFDN0IsT0FBQSxHQUFVLENBQUEsQ0FBRSxJQUFGLENBQU8sQ0FBQyxNQUFSLENBQUEsQ0FBZ0IsQ0FBQztNQUMzQixVQUFBLEdBQWEsT0FBQSxHQUFVLENBQUEsQ0FBRSxJQUFGLENBQU8sQ0FBQyxNQUFSLENBQUE7YUFDdkIsQ0FBQyxVQUFBLElBQWMsYUFBZixDQUFBLElBQWtDLENBQUMsT0FBQSxJQUFXLFVBQVo7SUFMeEIsQ0FwQ1o7SUEyQ0EsSUFBQSxFQUFNLFFBQUEsQ0FBQSxDQUFBO2FBQ0osQ0FBQSxDQUFFLE1BQUYsQ0FBUyxDQUFDLE1BQVYsQ0FBaUIsQ0FBQSxDQUFBLEdBQUE7ZUFBRyxJQUFDLENBQUEsaUJBQUQsQ0FBQTtNQUFILENBQWpCO0lBREk7RUEzQ047O0VBOENGLENBQUEsQ0FBRSxRQUFBLENBQUEsQ0FBQTtXQUFHLE1BQU0sQ0FBQyxJQUFQLENBQUE7RUFBSCxDQUFGO0FBL0RBIiwic291cmNlc0NvbnRlbnQiOlsiY2xhc3MgSW1hZ2VGZWVkXG4gIGltYWdlczogW11cbiAgZmVlZFVybDogJydcbiAgICBcbiAgY29uc3RydWN0b3I6IChmZWVkKSAtPiBcbiAgICBAZmVlZFVybCA9IGZlZWRcbiAgXG4gIHBhcnNlOiAoY2FsbGJhY2spIC0+IFxuICAgICQuZ2V0SlNPTihAZmVlZFVybCkuZG9uZSAoZGF0YSkgPT4gXG4gICAgICBAZmlsdGVySW1hZ2VzKGRhdGEpXG4gICAgICBjYWxsYmFjayhAaW1hZ2VzKVxuIFxuICBmaWx0ZXJJbWFnZXM6IChkYXRhKSAtPlxuICAgIEBpbWFnZXMucHVzaCBpdGVtLm1lZGlhLm0gZm9yIGl0ZW0gaW4gZGF0YS5pdGVtc1xuICAgIFxuXG5AUGFuZWxzPVxuICBmZWVkVXJsOiBcImh0dHA6Ly9hcGkuZmxpY2tyLmNvbS9zZXJ2aWNlcy9mZWVkcy9waG90b3NfcHVibGljLmduZT90YWdzPWRheXRvbitvaCZsYW5nPWVuLXVzJmZvcm1hdD1qc29uJmpzb25jYWxsYmFjaz0/XCJcbiAgaW1hZ2VzOiBbXVxuICBcbiAgaW5pdDogLT4gXG4gICAgQGZlZWQgPSBuZXcgSW1hZ2VGZWVkKEBmZWVkVXJsKVxuICAgIEBmZWVkLnBhcnNlICgoaW1hZ2VzKSA9PiBAbG9hZEltYWdlcyhpbWFnZXMpKVxuICAgIEBiaW5kKClcbiAgXG4gIGxvYWRJbWFnZXM6IChpbWFnZXMpIC0+XG4gICAgQGltYWdlcyA9IGltYWdlc1xuICAgIEBsb2FkUGFuZWxzKClcbiAgXG4gIGxvYWRQYW5lbHM6IC0+XG4gICAgZm9yIGluZGV4IGluIFsxLi4xMDBdXG4gICAgICBmZWVkU3JjID0gQGltYWdlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBAaW1hZ2VzLmxlbmd0aCldXG4gICAgICAkKFwiLnBhbmVsc1wiKS5hcHBlbmQgXCJcIlwiXG4gICAgICAgIDxkaXYgY2xhc3M9J3BhbmVsJyBkYXRhLXNyYz0nI3tmZWVkU3JjfScgPlxuICAgICAgICAgIDxkaXYgY2xhc3M9J2ZsaXBwZXInPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz0nZnJvbnQnIC8+XG4gICAgICAgICAgICA8aW1nIGNsYXNzPSdiYWNrJyAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICBcIlwiXCJcbiAgICBAbG9hZFZpc2libGVJbWFnZXMoKVxuICBcbiAgbG9hZFZpc2libGVJbWFnZXM6IC0+XG4gICAgZm9yIHBhbmVsIGluICQoXCIucGFuZWxzIC5wYW5lbFwiKVxuICAgICAgJHBhbmVsID0gJChwYW5lbClcbiAgICAgIGRvICgkcGFuZWwpID0+XG4gICAgICAgICRpbWcgPSAkcGFuZWwuZmluZChcImltZ1wiKVxuICAgICAgICBpZiBAaXNPblNjcmVlbigkcGFuZWwpXG4gICAgICAgICAgc3JjID0gJHBhbmVsLmRhdGEoJ3NyYycpXG4gICAgICAgICAgJGltZy5hdHRyKCdzcmMnLCBzcmMpLm9uICdsb2FkJywgPT4gQGZsaXBQYW5lbCgkcGFuZWwpXG4gIFxuICBmbGlwUGFuZWw6ICgkZWxlbSkgLT4gJGVsZW0udG9nZ2xlQ2xhc3MgJ2ZsaXAnXG4gIFxuICBpc09uU2NyZWVuOiAoZWxlbSkgLT5cbiAgICBkb2NWaWV3VG9wID0gJCh3aW5kb3cpLnNjcm9sbFRvcCgpXG4gICAgZG9jVmlld0JvdHRvbSA9IGRvY1ZpZXdUb3AgKyAkKHdpbmRvdykuaGVpZ2h0KClcbiAgICBlbGVtVG9wID0gJChlbGVtKS5vZmZzZXQoKS50b3BcbiAgICBlbGVtQm90dG9tID0gZWxlbVRvcCArICQoZWxlbSkuaGVpZ2h0KClcbiAgICAoZWxlbUJvdHRvbSA8PSBkb2NWaWV3Qm90dG9tKSBhbmQgKGVsZW1Ub3AgPj0gZG9jVmlld1RvcClcbiAgXG4gIGJpbmQ6IC0+XG4gICAgJCh3aW5kb3cpLnNjcm9sbCA9PiBAbG9hZFZpc2libGVJbWFnZXMoKVxuICAgIFxuJCAtPiBQYW5lbHMuaW5pdCgpIl19
//# sourceURL=coffeescript