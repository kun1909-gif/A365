var tl = gsap.timeline({
  
    scrollTrigger:{
        trigger:"#Page6",
        //markers:true,
        start:" 85%",
        scrub:true
    },

  
})
tl.to("#one-photo",{
    x:-150,
    y:-200,
    duration:1,
},"helo")
tl.to("#three-photo",{
    x:150,
    y:-200,
    duration:1,
},"helo")
tl.to("#four-photo",{
    x:-150,
    y:200,
    duration:1,
},"helo")
tl.to("#five-photo",{
    x:150,
    y:200,
    duration:1,
},"helo")




