export let preLoader = () => {
  let tl = new gsap.timeline({
    duration:0.05,
    ease:'power4.out',
    onComplete: function(){
      $('#preloader').remove();
    }
  })
  tl.to('#preloader svg', {scale:0})
	tl.to('#preloader', {opacity:0})
}

export let externalLinks= () => {
	// console.log('external link');
  $('a').each(function() {
    let a = new RegExp('/' + window.location.host + '/');
    if(!a.test(this.href)) {
      $(this).on('click', function(event) {
        event.preventDefault();
        event.stopPropagation();
        window.open(this.href, '_blank');
      });
    }
  });
}

export let smoothScrolling = (theLink) => {
  
  let target = $(theLink).attr('href');
  let headerHeight = $('.header').outerHeight(); 
  gsap.to(window, {duration:.5, ease: 'circ.out', 
    scrollTo:{
      y:target, 
      // Activate if Header Is Fixed
      // offsetY:headerHeight
    }
  });
  return false;
}

export let mobileNavSetup = () => {
  gsap.set('nav a', {opacity:0, x:'50%'});
}
