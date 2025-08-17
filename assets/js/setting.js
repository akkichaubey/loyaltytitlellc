
AOS.init({
  offset: 120,
  duration: 900,
  once: true, 
})

jQuery(document).ready(function () {
  
  // Only apply if screen width >= 1025px
  if (window.matchMedia("(min-width: 1025px)").matches) {
    const $header = $(".header-wrap header");
    let lastScroll = 0;

    // Ensure header is visible at start
    $header.css({ transform: "translateY(0%)" });

    $(window).on("scroll", function () {
      const currentScroll = $(this).scrollTop();

      if (currentScroll > lastScroll && currentScroll > 100) {
        // scrolling down → hide header
        $header.stop().animate(
          { top: "-100%" }, // OR use transform for smoother
          { duration: 900, queue: false }
        );
      } else if (currentScroll < lastScroll) {
        // scrolling up → show header
        $header.stop().animate(
          { top: "0px" },
          { duration: 900, queue: false }
        );
      }
      lastScroll = currentScroll;
    });
  }


  var btn = jQuery(".back-to-top button");
  jQuery(window).scroll(function () {
    if (jQuery(window).scrollTop() > 300) {
      btn.addClass("show");
    } else {
      btn.removeClass("show");
    }
  });
  btn.on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, "500");
  });


  // SVG Create
  jQuery(function () {
    jQuery("img.svg").each(function () {
      var $img = jQuery(this);
      var imgID = $img.attr("id");
      var imgClass = $img.attr("class");
      var imgURL = $img.attr("src");
      jQuery.get(
        imgURL,
        function (data) {
          var $svg = jQuery(data).find("svg");
          if (typeof imgID !== "undefined") {
            $svg = $svg.attr("id", imgID);
          }
          if (typeof imgClass !== "undefined") {
            $svg = $svg.attr("class", imgClass + " replaced-svg");
          }
          $svg = $svg.removeAttr("xmlns:a");
          if (
            !$svg.attr("viewBox") &&
            $svg.attr("height") &&
            $svg.attr("width")
          ) {
            $svg.attr(
              "viewBox",
              "0 0 " + $svg.attr("height") + " " + $svg.attr("width")
            );
          }
          $img.replaceWith($svg);
        },
        "xml"
      );
    });
  }); 
  /*==============================================================*/
  // click to scroll section end
  /*==============================================================*/

  var headerwrap = jQuery(".header-wrap");
  jQuery(window).on("load scroll", function () {
    if (jQuery(this).scrollTop() > 54) {
      jQuery(headerwrap).addClass("sticky");
    } else {
      jQuery(headerwrap).removeClass("sticky");
    }
  });


  // Menu toggle functionality
   jQuery(".menu-toggle button, header .overlay, .header-right a").click(function () {
    // jQuery("body").toggleClass("overflow-hidden");
    if (window.innerWidth < 1025) {
      jQuery(".header-menu").toggleClass("menu-open");
      jQuery("header .overlay").toggleClass("active");
      jQuery(".menu-arrow").removeClass("active");
      jQuery("body").toggleClass("overflow-hidden");
    }
  });
  // Close menu when Esc key is pressed
  jQuery(document).on("keydown", function (event) {
    if (event.key === "Escape") {
      if (jQuery(".header-menu").hasClass("menu-open")) {
        jQuery(".sub-menu, .mega-menu").removeAttr("style");
        jQuery("header .overlay").removeClass("active");
        jQuery(".menu-arrow").removeClass("active");
        jQuery("body").removeClass("overflow-hidden");
      }
    }
  });
 jQuery(".menu-arrow").click(function (e) {
    e.preventDefault();    
    jQuery(this).toggleClass('active');
    jQuery(this).next().slideToggle();
    jQuery(this).closest("li").siblings().find('.menu-arrow').removeClass('active');
    jQuery(this).closest("li").siblings().find('.sub-menu').slideUp();
});

  jQuery(window).on("resize", function () {
    if (window.innerWidth > 1024) {
      jQuery(".sub-menu, .mega-menu").removeAttr("style");
      jQuery(".menu-arrow").removeClass("active");
      jQuery("header .overlay").removeClass("active");
      jQuery(".header-menu").removeClass("menu-open");
      jQuery("body").removeClass("overflow-hidden");
    }
  });

  // Show all gallery items on load
    jQuery('.gallery-item').fadeIn(0);

    // Filter click handler
    jQuery('.filter-buttons button').click(function () {
      const filter = jQuery(this).attr('data-filter');

      // Toggle active class
      jQuery('.filter-buttons button').removeClass('active');
      jQuery(this).addClass('active');

      // Animate filtering
      jQuery('.gallery-item').each(function () {
        const item = jQuery(this);
        if (filter === 'all' || item.hasClass(filter)) {
          item.stop(true, true).fadeIn(400);
        } else {
          item.stop(true, true).fadeOut(400);
        }
      });
    });
});

//teamslider
var teamSlider = new Swiper(".team-slider", {
  slidesPerView: 1,
  spaceBetween: 10,
  pagination: {
    el: ".team-pagination",
    clickable: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    992: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 68,
    },
  },
});

//teamslider
var testimonialSlider = new Swiper(".testimonial-slider", {
  slidesPerView: 1,
  spaceBetween: 10,
  pagination: {
    el: ".team-pagination",
    clickable: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    992: {
      slidesPerView: 2,
      spaceBetween: 30,
    }
  },
});

Fancybox.bind("[data-fancybox]", {
  // Your custom options
});