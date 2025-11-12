var a=gsap.timeline({
    scrollTrigger:{
        trigger:".one",
        start:"0% 100%",
        end:"50% 50%",
        scrub:true
    }
})

a.to('#fanta',{
    top:"115%",
    left:"-2%",
    zIndex:2
},0)

a.to('#orange-cut',{
    top:"140%",
    left:"20%",
    zIndex:1
},0)

a.to('#orange',{
    top:"165%",
    right:"8%",
    height: "40%"
},0)

a.to('#leaf',{
    top:"100%",
    left:"80%",
    zIndex:4,
    rotation:"350deg",
    height:"25%",
    
},0)

a.to('#leaf2',{
    top:"95%",
    left:"6%",
    zIndex:1,
    height:"20%",
    rotation:"360deg"
},0)

var b=gsap.timeline({
    scrollTrigger:{
        trigger:".two",
        start:"0% 100%",
        end:"50% 50%",
        scrub:true
    }
})

b.to("#fanta",{
    top:"238%",
    left:"22%",
    height:"75%",
},'a')

b.to("#orange-cut",{
    top:"220%",
    left:"35%",
    height:"55vh"
},'a')