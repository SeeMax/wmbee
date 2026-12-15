import { 
  preLoader,
  externalLinks,
  gsapRegisters,
  clickEvents,
  mobileNavSetup,
  animateSection
} from './index.js';
 

$(window).on('beforeunload', function() {
  $(window).scrollTop(0);
});


window.addEventListener('load', function() {
    // Setup Basic Functionality
    preLoader();
    // externalLinks();
    gsapRegisters();
    animateSection();
    // clickEvents();
    // mobileNavSetup();
    
    
    if($('body').hasClass('page-home')) {
      
    }

    if($('body').hasClass('page-projects')) {
      
    }
    
  
  if ($(window).width() <= 1024) {
    // mobileNavSetup();
  }
  else {
  
  }  
  
})

window.addEventListener('resize', function() {

  if ($(window).width() < 1024) {

  }
  else {

 }
});