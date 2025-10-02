//THIS JAVASCRIPT IS ALWAYS AVAILABLE FOR ALL PAGES Logout, logged in, Preview mode, ALWAYS AVAILABLE.

$(".site-tooltip").hover(function() {

        $(".site-tooltip-text").remove()

        /*
              $("<div>", {
                'class': "custom-tooltip-text",
              }).insertAfter($(this));
        */
        /*
        $("<div>", {
            'class': "iviewer_image_mask",
            css: {
                "background": "url('http://somesite.com/path/to/image.jpg')"
            }
        }).appendTo('#container');
        */

        $("<div>")
            .addClass('site-tooltip-text')
            .css({
                "position": "absolute"
            })
            .appendTo('body');

        //$(this).next(".custom-tooltip-text").append($(this).attr("longdesc"));

        $(".site-tooltip-text").append($(this).attr("longdesc"));

        var topOffset = $(this).offset().top - $(window).scrollTop();

        var offset = $(this).offset();
        var height = $(this).height();
        var width = $(this).width();
        var top = offset.top + height + "px";
        //var left = offset.left + width + "px";

        //var top = offset.top + "px";
        var left = offset.left + "px";

        var halfleft = (offset.left + width) / 2 + "px"

        $('.site-tooltip-text').css({
            'position': 'absolute',
            'left': left,
            'top': top
        });

    },
    function() {
        $(".site-tooltip-text").remove()

    });


$(".site-tooltip").click(function() {
    $(".site-tooltip-text-popup").remove();

    $("<div>")
        .addClass('site-tooltip-text-popup')
        .css({})
        .appendTo('body');

    $("<div>")
        .addClass('site-tooltip-text-popup-data')
        .css({})
        .appendTo('.site-tooltip-text-popup');

    $("<div>")
        .addClass('site-tooltip-text-popup-close')
        .css({})
        .appendTo('.site-tooltip-text-popup-data');

    $("<div>")
        .addClass('site-tooltip-text-popup-desc')
        .css({})
        .appendTo('.site-tooltip-text-popup-data');

    $(".site-tooltip-text-popup-data").append($(this).attr("longdesc"));

});

$(".site-tooltip-text-popup-close").click(function() {
    $(".site-tooltip-text-popup").remove();
});


$(document.body).on('click', '.site-tooltip-text-popup-close', function() {
    $(".site-tooltip-text-popup").remove();
});


$(".site-hover-change-text").hover(function() {
        $(".site-hover-change-text strong").html($(this).attr("title"));
        $(".site-hover-change-text strong").removeClass("site-updated-word");

        $(".site-hover-change-text strong").addClass("site-updated-word-hide");

        setTimeout(function() {
            $(".site-hover-change-text strong").addClass("site-updated-word");
        }, 100);

    },
    function() {
        $(".site-hover-change-text strong").html("...");
        $(".site-hover-change-text strong").removeClass("site-updated-word");
        $(".site-hover-change-text strong").removeClass("site-updated-word-hide");
    });



function determineDropDirection() {
    $(".visitor-header-block").each(function() {
        $(this).css({
            visibility: "hidden",
            display: "block"
        });


        $(this).parent().removeClass("dropup");
        $(this).parent().removeClass("dropleft");

        if ($(this).offset().top > $(window).innerHeight() - 360) {
            console.log("write plz")
            console.log("top 1: " + $(this).offset().top + $(this).outerHeight())
            console.log("top 2: " + $(window).innerHeight() + $(window).scrollTop())
            $(this).parent().addClass("dropup");
        }

        if ($(this).offset().left < 310) {



            console.log("$(this).offset().left: " + $(this).offset().left)
            console.log("$(this).outerWidth(): " + $(this).outerWidth())
            console.log("left 1: " + $(this).offset().left + $(this).outerWidth())

            console.log("$(window).innerWidth(): " + $(window).innerWidth())
            console.log("$(window).scrollLeft(): " + $(window).scrollLeft())
            console.log("left 2: " + $(window).innerWidth() + $(window).scrollLeft())

            $(this).parent().addClass("dropleft");
        }

        $(this).removeAttr("style");
    });
}

$(document).ready(function() {


    if ($(".site-page-recommendation-wrapper").length) {
        $(".site-page-recommendation-wrapper").hide();

        $(".site-page-recommendation-wrapper .site-pr-icon").click(function() {
            $(".site-pr-list-wrapper").addClass("site-pr-list-wrapper-active");
            $(".site-pr-list").removeClass("site-pr-list-full");
            $(".site-pr-list-show-more").show();
        });

        $(".site-pr-list-show-more").click(function() {
            $(".site-pr-list").addClass("site-pr-list-full");
            $(".site-pr-list-show-more").hide();
        });

        $(".site-pr-list-close").click(function() {
            $(".site-pr-list-wrapper").removeClass("site-pr-list-wrapper-active");
            $(".site-pr-list").removeClass("site-pr-list-full");
        });

        var fixmeTop = $("body").height() / 2;


        $(document).on('scroll.recommendation', function() {

            var currentScroll = $(window).scrollTop();

            if (currentScroll >= fixmeTop) {
                $(".site-page-recommendation-wrapper").show();
                $(".site-pr-list-wrapper").addClass("site-pr-list-wrapper-active");
                $(document).off('scroll.recommendation')
            }
        })

    }

    if ($('#moving-block').length) {
        var div = document.getElementById('moving-block');
        var isDown = -1;
        var offset = 0;
        var mousePosition = 0;
        document.addEventListener('mousemove', move);

        div.addEventListener('mousedown', function(e) {
            isDown = true;
            offset = [
                div.offsetLeft - e.clientX,
                div.offsetTop - e.clientY
            ];
            console.log("1")

        }, true);

        div.addEventListener('mouseup', function(e) {
            isDown = false;
            determineDropDirection();
            console.log("2")
        }, true);

        function move(e) {
            let event = e || window.event;
            e.preventDefault();
            if (isDown) {
                e.preventDefault();
                mousePosition = {
                    x: event.clientX,
                    y: event.clientY
                };

                div.style.left = (mousePosition.x + offset[0]) + 'px';
                div.style.top = (mousePosition.y + offset[1]) + 'px';
            }
        }
    }

    if ($(window).width() < 600) {
        $(".site-display-filter-title").click(function() {
            $(this).next(".site-display-filter-desc").slideToggle();
            $(this).toggleClass("site-display-filter-title-active")
        });
    }

    if ($("body:not(.cms-page-is-in-edit-mode) .site-table-accordion").length) {

        $(".site-table-accordion tr").each(function() {
            $(this).addClass("site-tbl-accordion-row");

            $(this).children("th").each(function() {
                $(this).parent("tr").addClass("site-tbl-accordion-header");
            });

            $(this).children("td").each(function() {
                $(this).parent("tr").addClass("site-tbl-accordion-desc");
            });

            $(this).find("table").addClass("site-tbl-accordion-sub-tbl")
            $(".site-tbl-accordion-sub-tbl").find("tr").removeClass()
            $(".site-tbl-accordion-sub-tbl").find("th").removeClass()
            $(".site-tbl-accordion-sub-tbl").find("td").removeClass()
        });

        $(".site-table-accordion tr.site-tbl-accordion-header").each(function() {});

        $(".site-table-accordion tr.site-tbl-accordion-header").each(function() {
            $(this).nextUntil('tr.site-tbl-accordion-header').find(' > td').wrap("<div class='site-tbl-accordion-desc-wrapper'></div>");

            $(this).click(function() {
                $(this).toggleClass("site-tbl-accordion-header-active");
                $(this).nextUntil('tr.site-tbl-accordion-header').toggleClass("site-tbl-accordion-desc-active");
                $(this).nextUntil('tr.site-tbl-accordion-header').find('.site-tbl-accordion-desc-wrapper').slideToggle();
                if ($(this).nextUntil('tr.site-tbl-accordion-header').find('.site-tbl-accordion-desc-wrapper').find("iframe")) {

                    var iframe_block = $(this).nextUntil('tr.site-tbl-accordion-header').find('.site-tbl-accordion-desc-wrapper').find("iframe");

                    iframeReload(iframe_block.get(0));
                }
            });

        });
    }

    if ($("body:not(.cms-page-is-in-edit-mode) .site-table-tabs").length) {
        $(".site-table-tabs").each(function() {
            var $this = $(this);
            var $table_tr = $this.find("tbody:first > tr");
            var $table_th = $this.find(".site-tbl-tab-header");

            //now next loop
            $.each($table_tr, function(n, e) {
                $(this).children("th").each(function() {
                    $(this).parent("tr").addClass("site-tbl-tab-header");
                });
            });

            $('.site-tbl-tab-header').each(function() {
                var $nextGroup = $(this).nextUntil('.site-tbl-tab-header');
                $nextGroup.add($nextGroup).wrapAll('<div class="site-tbl-tab-desc"><div class="site-tbl-tab-desc-block"></div></div>');
            });

            $this.find('.site-tbl-tab-header').wrapAll('<div class="site-tbl-tab-header-wrapper"></div>').andSelf();
            $this.find('.site-tbl-tab-header-wrapper').addClass("site-tbl-tab-header-" + $this.find('.site-tbl-tab-header-wrapper').children().length)

            $this.find('.site-tbl-tab-desc').wrapAll('<div class="site-tbl-tab-desc-wrapper"></div>').andSelf();

            $this.find(".site-tbl-tab-header-wrapper .site-tbl-tab-header:first").addClass("site-tbl-tab-header-active");
            $this.find(".site-tbl-tab-desc-wrapper .site-tbl-tab-desc:first").addClass("site-tbl-tab-desc-active")

            $this.find(".site-tbl-tab-header").click(function() {
                $this.find(".site-tbl-tab-header").removeClass("site-tbl-tab-header-active");
                $this.find(".site-tbl-tab-desc").removeClass("site-tbl-tab-desc-active");

                $(this).addClass("site-tbl-tab-header-active");
                var tab_header_index = $(this).index();
                $this.find('.site-tbl-tab-desc-wrapper .site-tbl-tab-desc').eq(tab_header_index).addClass("site-tbl-tab-desc-active")
            });

            $this.find('.site-tbl-tab-desc').each(function() {
                $("<div class='site-tbl-tab-accordion-title'>accr titil</div>").prependTo($(this));
            });

            $this.find(".site-tbl-tab-header").each(function() {
                var tab_header_index = $(this).index();
                $this.find('.site-tbl-tab-desc-wrapper .site-tbl-tab-desc .site-tbl-tab-accordion-title').eq(tab_header_index).text($(this).text());
            });

            $this.find(".site-tbl-tab-accordion-title").click(function() {

                if ($(this).hasClass("site-tbl-tab-accordion-title-active")) {
                    $this.find(".site-tbl-tab-desc-block").slideUp();
                    $this.find(".site-tbl-tab-accordion-title").removeClass("site-tbl-tab-accordion-title-active")
                    return true;
                }

                $this.find(".site-tbl-tab-accordion-title").removeClass("site-tbl-tab-accordion-title-active")
                $this.find(".site-tbl-tab-desc-block").slideUp()
                $(this).addClass("site-tbl-tab-accordion-title-active")
                $(this).next(".site-tbl-tab-desc-block").slideDown().addClass("site-tbl-tab-desc-block-active")
            })
        });
    }

    if ($(".site-thumbnail").length) {

        $('.site-thumbnail:not(.site-thumbnail-show-desc-popup) .site-thumbnail-wrapper').each(function() {
            var desc_data = "";

            $(this).magnificPopup({
                delegate: '.site-thumbnail-link', // the selector for gallery item
                type: 'image',
                mainClass: 'mfp-with-zoom',
                gallery: {
                    enabled: true
                },
                image: {
                    tError: 'Image could not load',

                    markup: '<div class="mfp-figure">' +
                        '<div class="mfp-close"></div>' +
                        '<figure><div class="mfp-img"></div>' +
                        '<figcaption><div class="mfp-bottom-bar">' +
                        '<div class="mfp-title"></div>' +
                        '<div class="mfp-counter"></div>' +
                        '</div></figcaption></figure>' +
                        '</div>', // Popup HTML markup. `.mfp-img` div will be replaced with img tag,
                    titleSrc: function(item) {
                        return item.el.parents(".site-thumbnail-block").find(".site-thumbnail-more-desc").clone();
                    },
                },
                zoom: {
                    enabled: true,

                    duration: 300, // duration of the effect, in milliseconds
                    easing: 'ease-in-out', // CSS transition easing function
                    opener: function(openerElement) {
                        return openerElement.is('img') ? openerElement : openerElement.find('img');
                    }
                },

            });
        });


        $('.site-thumbnail.site-thumbnail-show-desc-popup .site-thumbnail-wrapper').each(function() {
            var desc_data = "";

            $(this).magnificPopup({
                delegate: '.site-thumbnail-link', // the selector for gallery item
                type: 'image',
                mainClass: 'mfp-with-zoom',
                gallery: {
                    enabled: true
                },
                image: {
                    tError: 'Image could not load',

                    markup: '<div class="mfp-figure">' +
                        '<div class="mfp-close"></div>' +
                        '<figure><div class="mfp-img"></div>' +
                        '<figcaption><div class="mfp-bottom-bar">' +
                        '<div class="mfp-title"></div>' +
                        '<div class="mfp-counter"></div>' +
                        '</div></figcaption></figure>' +
                        '</div>', // Popup HTML markup. `.mfp-img` div will be replaced with img tag,

                    titleSrc: function(item) {
                        return item.el.parents(".site-thumbnail-block").find(".site-thumbnail-desc").clone();
                    },

                },
                zoom: {
                    enabled: true,

                    duration: 300, // duration of the effect, in milliseconds
                    easing: 'ease-in-out', // CSS transition easing function
                    opener: function(openerElement) {
                        return openerElement.is('img') ? openerElement : openerElement.find('img');
                    }
                },

            });
        });
    }



    $(".site-thumbnail-block .site-thumbnail-desc").each(function() {
        if ($.trim($(this).html()) == '') {
            $(this).remove();
        }
    });

    $(".site-thumbnail-block .site-thumbnail-more-desc").each(function() {
        if ($.trim($(this).html()) == '') {
            $(this).parents(".site-thumbnail-block").addClass("site-thumbnail-no-more-desc")
            $(this).remove();

        }
    });



    // POPUP SLIDER
    $(".site-slider-pop-wrapper").each(function(index) {
        $(this).click(function() {
            if (!($(this).hasClass("site-active-slider-pop-wrapper"))) {
                $(".site-slider-pop-wrapper").removeClass("site-active-slider-pop-wrapper");
            }

            $(this).toggleClass("site-active-slider-pop-wrapper");
            $(".site-slider-popup .slick-arrow").toggleClass("hidden-block")

            return true;

        });
    });


    //We initialiaze Masonry only if there is an integration feature Directory present in the page
    $("body:not(.cms-page-is-in-edit-mode) .site-feature-accordion-wrapper").each(function() {
        $(this).find(".cms-feature-datablock").hide();
    });

    $("body:not(.cms-page-is-in-edit-mode) .site-feature-accordion-wrapper .cms-feature-title").click(function() {

        $(this).parents(".site-feature-accordion-wrapper").toggleClass("site-feature-accordion-active").find(".cms-feature-datablock").slideToggle();

        if ($(this).parents(".site-feature-accordion-wrapper").find(".cms-feature-datablock").find("iframe")) {
            var iframe_block = $(this).parents(".site-feature-accordion-wrapper").find(".cms-feature-datablock").find("iframe");

            iframeReload(iframe_block.get(0));
        }

    });


});

function iframeReload(iframe) {
    if (iframe) {
        try {
            iframe.contentDocument.location.reload();
        } catch (e) {

        }
    }
}



$(document).ready(function() {
    $(window).scroll(function() {
        $('*[class*="site-animation-"]').each(function() {
            var pos = $(this).position();
            var windowpos = $(window).scrollTop();

            var a = $(window).innerHeight() + $(window).scrollTop()

            //if (windowpos >= pos.top) {
            if ($(this).offset().top < $(window).innerHeight() + $(window).scrollTop() - 300) {
                $(this).addClass("site-animation-active"); // replace this by whatever class you want

            } else {

                if ($(this).hasClass('site-animation-right-wrapper') || $(this).hasClass('site-animation-left-wrapper')) {
                    return
                } else if (!$(this).hasClass('site-animation-right-wrapper') || !$(this).hasClass('site-animation-left-wrapper')) {
                    $(this).removeClass("site-animation-active");
                }
            }
        });
    });
});