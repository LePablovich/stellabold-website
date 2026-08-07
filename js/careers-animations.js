document.addEventListener("DOMContentLoaded", () => {
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const heroTimeline = gsap.timeline();

    heroTimeline
    .from(".navbar", {
        y:-80,
        opacity:0,
        duration:1,
        ease:"power3.out"
    })
    .from(".careers-hero [data-i18n='careers_label']", {
        y:40,
        opacity:0,
        duration:.8,
        ease:"power3.out"
    }, "-=.5")
    .from(".careers-hero h1", {
        y:80,
        opacity:0,
        duration:1,
        ease:"power4.out"
    }, "-=.5")
    .from(".careers-hero [data-i18n='careers_subtitle'], .careers-hero [data-i18n='careers_desc']", {
        y:40,
        opacity:0,
        stagger:.15,
        duration:.8,
        ease:"power3.out"
    }, "-=.8");

    gsap.utils.toArray(".career-animate").forEach(element=>{
        gsap.fromTo(
            element,
            {
                opacity:0,
                y:50
            },
            {
                opacity:1,
                y:0,
                duration:1,
                ease:"power3.out",
                scrollTrigger:{
                    trigger:element,
                    start:"top 85%",
                    once:true
                }
            }
        );
    });
});
