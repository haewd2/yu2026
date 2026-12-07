function mysize() {
	"use strict";
	
}

$(window).resize(function() {
	"use strict";
	mysize();
});

$(function() {
	"use strict";
	mysize();
	
	var windowH = $(window).height();

	var Bottomoffset = windowH/2;
	var duration1 = 0;
	$(window).scroll(function() {
		if ($(this).scrollTop() > Bottomoffset) {
			$('.top_go').stop().fadeIn(duration1);
		} else {
			$('.top_go').stop().fadeOut(duration1);
		}
	});
	$('.top_go').click(function(event) {
		event.preventDefault();
		$('html, body').stop().animate({scrollTop: 0}, 500);
		return false;
	});
	
	AOS.init({
		easing: 'ease-out-expo',
		once: true,
		duration: 900
	});
	
	var smenuk = $(".jheader");
	$(window).scroll(function(){
		var position = $(window).scrollTop();	 					 	
		if(position > 70){
			$('.back_btn').addClass('active');
		}else{
			$('.back_btn').removeClass('active');
		}
	});

	/* 동작 타이머 (메인 페이지 제외, sub 폴더 내 페이지 전체 적용) */
	if (!$('body').hasClass('main_only')) {
		const IDLE_TIME_LIMIT = 120000;
		let idleTimer;
		const targetUrl = '../index.html';

		function startIdleTimer() {
			clearTimeout(idleTimer);
			idleTimer = setTimeout(redirectToHome, IDLE_TIME_LIMIT);
		}
		function redirectToHome() {
			window.location.href = targetUrl;
		}

		$(document).on('mousemove keydown scroll touchstart touchend', function() {
			startIdleTimer();
		});
		startIdleTimer();
	}
});

Zepto(function($) {
	$(window).on('load', function() {
		$.each($(".ezkorry-roller"), function(index, item) {
			const wrapper = $("<div />", { class:"ezkorry-roller-wrapper"});
			const roller = $(item);
			roller.append(wrapper);
			const span = roller.find('span').first();
			wrapper.append(span);

			const span_width = span.get(0).offsetWidth;
			const max_width = roller.width() + span_width;
			let inner_width = span_width;

			while(max_width > inner_width) {
				wrapper.append(span.clone());
				inner_width += span_width;
			}
			
			anime({
				targets: wrapper.get(0),
				translateX: {
					value: '-=' + span_width + 'px',
					duration: 40000
				},
				loop: true,
				easing: 'linear'
			});
		});
	});
});