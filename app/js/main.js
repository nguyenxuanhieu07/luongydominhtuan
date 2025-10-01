var header_function={
	init: function() {
		var btn_menu=jQuery('.btn-mb-menu');
		var mb_drop_menu=jQuery('.menu-item.dropdown');
		if(btn_menu.length>0) {
			btn_menu.on('click',function() {
				jQuery('.menu-header').toggleClass('show-menu')
			})
		}
		if(mb_drop_menu.length>0) {
			mb_drop_menu.on('click',function() {
				jQuery(this).find('.dropdown-menu').toggleClass('show');
			})
		}
	}
}
var slick_function={
	init: function() {
		slick_function.home_list_work();
		slick_function.home_list_vieo();
	},
	home_list_work: function() {
		var list_slide=jQuery('.list-work'),
			item=jQuery('.list-work .post');
		if(list_slide.length>0&&item.length>4) {
			list_slide.slick({
				dots: false,
				arrow: true,
				speed: 1000,
				//autoplay: true,
				autoplaySpeed: 3000,
				slidesToShow: 4,
				slidesToScroll: 4,
				responsive: [
					{
						breakpoint: 575,
						settings: {
							slidesToShow: 1.5,
							slidesToScroll: 1,
							infinite: true,
							dots: false,
							centerMode: false,
							arrows: true,
						},
					},
				],
			});
		} else {
			list_slide.slick({
				slidesToShow: 1.5,
				slidesToScroll: 1,
				mobileFirst: true,
				arrows: true,
				dots: false,
				responsive: [
					{
						breakpoint: 575,
						settings: "unslick",
					},
				],
			});
		}
	},
	home_list_vieo: function() {
		var list_slide=jQuery('.list-video'),
			item=jQuery('.list-video .post');
		if(list_slide.length>0&&item.length>4) {
			list_slide.slick({
				dots: false,
				arrow: true,
				speed: 1000,
				//autoplay: true,
				autoplaySpeed: 3000,
				slidesToShow: 4,
				slidesToScroll: 4,
				responsive: [
					{
						breakpoint: 575,
						settings: {
							slidesToShow: 1.5,
							slidesToScroll: 1,
							infinite: true,
							dots: false,
							centerMode: false,
							arrows: true,
						},
					},
				],
			});
		} else {
			list_slide.slick({
				slidesToShow: 1.5,
				slidesToScroll: 1,
				mobileFirst: true,
				arrows: true,
				dots: false,
				responsive: [
					{
						breakpoint: 575,
						settings: "unslick",
					},
				],
			});
		}
	},
}
jQuery(document).ready(function() {
	header_function.init();
	slick_function.init();
})