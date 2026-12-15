export let animateSection = () => {
  
  let totalSections = $('section').length;
  let windowHeight = Math.round(window.innerHeight);
  let myScrollHeight = windowHeight/2;
  let myScrollOffset = (windowHeight/6);
  let fullHeight = (myScrollHeight * totalSections) + myScrollHeight;
  
  // Set Overall Scroll Height
  gsap.set('.home-page', {height:fullHeight});
  gsap.set('.solosSingle', {opacity:0});
  gsap.set('.textGroup', {opacity:0});
  // Set 1st Background Image as Visible
  gsap.set('#sectionback1', {opacity:1});
  gsap.set('#overlay0', {opacity:1});
  gsap.to('#overlay0', {duration:1, opacity:0});
  
  // Include All Animations inside a global var 
  // We can access them via the section trig loop 
  // using a var in the function name
  let sectionAnim = {

    sectionAnim1: () => {
      let thisSec = $('#section1');
      let thisOverlay = $('#overlay1');
      let backLines = $('.singleBackline');      
      let tl = gsap.timeline({
        // delay:1,
        paused:true,
        defaults: {
          duration:1,
          ease:'none',
        }
      });

      gsap.set(thisSec, {zIndex:1000});
      
      tl.fromTo(thisSec, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(thisOverlay, 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(backLines, 
        {opacity:0}, 
        {opacity:0.2}, 
      "scrollIn");

      // tl.to('.header-logo', 
      //   {width:'100%'},
      // "scrollIn");

      return tl;
    },

    sectionAnim2: () => {
      let thisSec = $('#section2');
      let thisBack = $('#sectionback2');
      let thisOverlay = $('#overlay2');
      let backLines = $('.singleBackline');
      let tl = gsap.timeline({
        paused:true,
        defaults: {
          duration:1,
          ease:'none',
        }
      });

      gsap.set(thisSec, {zIndex:1000});

      tl.fromTo(thisSec, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(thisOverlay, 
        {opacity:0}, 
        {opacity:1},
      "scrollIn");

      tl.fromTo(backLines, 
        {opacity:0.2}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo('.header-logo', 
      {width:280},
      {width:190},
      "scrollIn");

      

      return tl;
    },

    sectionAnim3: () => {
      let thisSec = $('#section3');
      let thisBack = $('#sectionback3');
      let thisOverlay = $('#overlay3');
      let backLines = $('.singleBackline').not('#bottom-small');
      let tl = gsap.timeline({
        paused:true,
        defaults: {
          duration:1,
          ease:'none',
        }
      });

      gsap.set(thisSec, {zIndex:1000});

      tl.fromTo(thisSec, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");
      tl.fromTo(thisBack, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");
      // tl.fromTo(sec1Back, 
      //   {opacity:1},
      //   {opacity:0}, 
      // "scrollIn");
      tl.fromTo(thisOverlay, 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(backLines, 
        {opacity:0.2, stroke:'white'}, 
        {opacity:1, stroke:'#EAC657'}, 
      "scrollIn");

      tl.fromTo('#bottom-small', 
        {opacity:0.2, stroke:'white'}, 
        {opacity:1, stroke:'black'}, 
      "scrollIn");

      tl.fromTo('#text-discover', 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo('#text-discover .backlinesSingleLetter', 
        {fill:'white'}, 
        {fill:'black'}, 
      "scrollIn");

      tl.fromTo('.header-logo', 
      {width:190},
      {width:190},
      "scrollIn");

      return tl;
    },

    sectionAnim4: () => {
      let thisSec = $('#section4');
      let thisBack = $('#sectionback4');
      let thisOverlay = $('#overlay4');
      let backLines = $('.singleBackline').not('#bottom-small');
      let tl = gsap.timeline({
        paused:true,
        defaults: {
          duration:1,
          ease:'none',
        }
      });

      gsap.set(thisSec, {zIndex:1000});

      tl.fromTo(thisSec, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");
      tl.fromTo(thisBack, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");
      tl.fromTo(thisOverlay, 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");
      
      tl.fromTo(backLines, 
        {opacity:1, stroke:'#EAC657'}, 
        {opacity:0, stroke:'#EAC657'}, 
      "scrollIn");

      tl.fromTo('.solosSingle', 
        {opacity:0, stroke:'white'}, 
        {opacity:0.5, stroke:'#FEF800'}, 
      "scrollIn");

      tl.fromTo('#bottom-small',
        {opacity:1, stroke:'black'}, 
        {opacity:1, stroke:'#FEF800'},
      "scrollIn");

      tl.fromTo('#text-what', 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo('#text-what .backlinesSingleLetter', 
        {fill:'white'}, 
        {fill:'#FEF800'}, 
      "scrollIn");
      

      return tl;
    },

    sectionAnim5: () => {
      let thisSec = $('#section5');
      let thisBack = $('#sectionback5');
      let thisOverlay = $('#overlay5');
      // let backLines = $();
      let tl = gsap.timeline({
        paused:true,
        defaults: {
          duration:1,
          ease:'none',
        }
      });

      gsap.set(thisSec, {zIndex:1000});

      tl.fromTo(thisSec, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(thisBack, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(thisOverlay, 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(['#mains .singleBackline', '#top-big', '#single-lines .singleBackline'], 
        {opacity:0, stroke:'#EAC657'}, 
        {opacity:1, stroke:'#FEF800'}, 
      "scrollIn");

      tl.fromTo('.solosSingle', 
        {opacity:0.5, stroke:'#FEF800'}, 
        {opacity:0, stroke:'white'}, 
      "scrollIn");

      tl.fromTo('#bottom-small',
        {opacity:1, stroke:'black'}, 
        {opacity:0, stroke:'#FDEE00'},
      "scrollIn");

      tl.fromTo([
        "#center-small",
        "#top-left-small",
        "#top-right-small",
        "#bottom-left-small",
        "#bottom-right-small"
      ],
        {opacity:0}, 
        {opacity:0},
      "scrollIn");

      tl.fromTo('#top-small',
        {opacity:0, stroke:'white'}, 
        {opacity:1, stroke:'white'},
      "scrollIn");

      tl.fromTo('#text-what', 
        {opacity:1}, 
        {opacity:0}, 
      "scrollIn");

      tl.fromTo('#text-why', 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo('#text-why .backlinesSingleLetter', 
        {fill:'white'}, 
        {fill:'white'}, 
      "scrollIn");

      tl.fromTo('.section5ImageClip', 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");
      
      return tl;
    },

    sectionAnim6: () => {
      let thisSec = $('#section6');
      let thisBack = $('#sectionback6');
      let thisOverlay = $('#overlay6');
      let backLines = $('.singleBackline').not('#top-small');
      let tl = gsap.timeline({
        paused:true,
        defaults: {
          duration:1,
          ease:'none',
        }
      });

      gsap.set(thisSec, {zIndex:1000});
      
      tl.fromTo(thisSec, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");
      
      tl.fromTo(thisBack, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(thisOverlay, 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo('.solosSingle', 
        {opacity:0}, 
        {opacity:0}, 
      "scrollIn");

      tl.fromTo(backLines, 
        {opacity:1, stroke:'#FEF800'}, 
        {opacity:0.3, stroke:'#FDEE00'}, 
      "scrollIn");

      // tl.fromTo([
      //   "#center-small",
      //   "#top-left-small",
      //   "#top-right-small",
      //   "#bottom-left-small",
      //   "#bottom-right-small"
      // ],
      //   {opacity:0}, 
      //   {opacity:0.3, stroke:'#FDEE00'},
      // "scrollIn");

      tl.fromTo('#top-small',
        {opacity:1, stroke:'white'}, 
        {opacity:1, stroke:'#FEF800'},
      "scrollIn");

      tl.fromTo('#text-why', 
        {opacity:1}, 
        {opacity:0}, 
      "scrollIn");

      tl.fromTo('#text-what', 
        {opacity:0}, 
        {opacity:0}, 
      "scrollIn");

      tl.fromTo('#text-hope', 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo('#text-hope .backlinesSingleLetter', 
        {fill:'white'}, 
        {fill:'#FEF800'}, 
      "scrollIn");

      return tl;
    },

    sectionAnim7: () => {
      let thisSec = $('#section7');
      let thisBack = $('#sectionback7');
      let thisOverlay = $('#overlay7');
      let backLines = $('.singleBackline').not('#top-small');
      let tl = gsap.timeline({
        paused:true,
        defaults: {
          duration:1,
          ease:'none',
        }
      });

      gsap.set(thisSec, {zIndex:1000});
      
      tl.fromTo(thisSec, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");
      
      tl.fromTo(thisBack, 
        {opacity:0},
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(thisOverlay, 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo(backLines, 
        {opacity:0.3}, 
        {opacity:0.25}, 
      "scrollIn");

      tl.fromTo('#text-why', 
        {opacity:0}, 
        {opacity:0}, 
      "scrollIn");

      tl.fromTo('#top-small',
        {opacity:1, stroke:'#FEF800'}, 
        {opacity:1, stroke:'#FEF800'},
      "scrollIn");

      tl.fromTo('#text-partner', 
        {opacity:0}, 
        {opacity:1}, 
      "scrollIn");

      tl.fromTo('#text-partner .backlinesSingleLetter', 
        {fill:'white'}, 
        {fill:'#FEF800'}, 
      "scrollIn");

      
      return tl;
    },
  };
  
  // Fire An Animation From Above for Each Section
  let sectionTrig = (myCount) => {
    if (myCount === 1) {
      var startHeight = -1;
    } else {
      var startHeight = (myScrollHeight * (myCount - 1)) - myScrollOffset;
    }
    let endHeight = (myScrollHeight * (myCount)) - myScrollOffset - 1;

    console.log('start height'+myCount+' is '+startHeight);
    console.log('end height'+myCount+' is '+endHeight);

    ScrollTrigger.create({
      // trigger:'body',
      start:startHeight,
      end:endHeight, 
      scrub:1,
      onEnter: function(){
        sectionAnim['sectionAnim'+myCount]().play();
      },
      onLeave: function(){
        sectionAnim['sectionAnim'+myCount]().reverse(0);
      },
      onEnterBack:function(){
        sectionAnim['sectionAnim'+myCount]().play();
      },
      onLeaveBack: function(){
        sectionAnim['sectionAnim'+myCount]().reverse(0);
      },
    });
  }

  // Call The Trigger On Every Section
  // Animation triggers are calculated in the function
  let i = 1;
  $('section').each(function(){
    sectionTrig(i);
    i++
  })

}
