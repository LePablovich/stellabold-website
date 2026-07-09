/* =======================================================
   STELLABOLD ANIMATIONS
======================================================= */


document.addEventListener("DOMContentLoaded", () => {


    gsap.registerPlugin(ScrollTrigger);


    /* ===================================================
        GLOBAL NAVBAR
    =================================================== */

    const heroTimeline = gsap.timeline();


    heroTimeline

    .from(".navbar", {

        y:-80,

        opacity:0,

        duration:1,

        ease:"power3.out"

    })


    .from(".hero .section-tag", {

        y:40,

        opacity:0,

        duration:.8,

        ease:"power3.out"

    }, "-=.5")


    .from(".hero h1 span", {

        y:80,

        opacity:0,

        stagger:.15,

        duration:1,

        ease:"power4.out"

    }, "-=.5")


    .from(".hero-right", {

        x:60,

        opacity:0,

        duration:1,

        ease:"power3.out"

    }, "-=.8");



    /* ===================================================
       BLOB PARALLAX
    =================================================== */


    gsap.to(".blob-one",{

        y:150,

        x:-80,

        scrollTrigger:{

            trigger:".hero",

            start:"top top",

            end:"bottom top",

            scrub:1.5

        }

    });



    gsap.to(".blob-two",{

        y:-120,

        x:100,

        scrollTrigger:{

            trigger:".hero",

            start:"top top",

            end:"bottom top",

            scrub:2

        }

    });



    gsap.to(".blob-three",{

        scale:1.4,

        scrollTrigger:{

            trigger:".hero",

            start:"top top",

            end:"bottom top",

            scrub:2

        }

    });






    /* ===================================================
       GLOBAL FADE UP
    =================================================== */


    gsap.utils.toArray(".fade-up").forEach(element=>{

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






/* ===================================================
   STORY BLOCKS
=================================================== */


gsap.utils.toArray(".story-block").forEach(block=>{


    const content = block.querySelector(".story-content");

    const number = block.querySelector(".story-number");


    gsap.from(content,{

        y:80,

        opacity:0,

        duration:1,

        ease:"power3.out",

        scrollTrigger:{

            trigger:block,

            start:"top 75%",

            once:true

        }

    });



    gsap.from(number,{

        x:-80,

        opacity:0,

        duration:1.2,

        ease:"power4.out",

        scrollTrigger:{

            trigger:block,

            start:"top 80%",

            once:true

        }

    });


});




 /* ===================================================
   INDUSTRY CARDS
=================================================== */


gsap.utils.toArray(".industry-card").forEach((card,index)=>{


    gsap.fromTo(card,

        {

            opacity:0,

            y:60

        },

        {

            opacity:1,

            y:0,

            duration:.8,

            delay:index * .08,

            ease:"power3.out",


            scrollTrigger:{

                trigger:card,

                start:"top 90%",

                once:true

            }


        }

    );


});


/* ===================================================
   WHY STELLABOLD CARDS
=================================================== */


gsap.fromTo(".why-card",

{

    opacity:0,

    y:70

},

{

    opacity:1,

    y:0,

    stagger:0.18,

    duration:0.9,

    ease:"power3.out",

    scrollTrigger:{

        trigger:".why",

        start:"top 75%",

        once:true

    }

});


/* ===================================================
   WORKFLOW
=================================================== */


gsap.utils.toArray(".workflow-item").forEach((item,index)=>{


    gsap.fromTo(item,

        {

            opacity:0,

            x:-50

        },

        {

            opacity:1,

            x:0,

            duration:1,

            delay:index*.15,

            ease:"power3.out",


            scrollTrigger:{

                trigger:item,

                start:"top 90%",

                once:true

            }


        }

    );


});


    /* ===================================================
       BUTTON MAGNETIC EFFECT
    =================================================== */


    const buttons = document.querySelectorAll(".primary-btn");



    buttons.forEach(button=>{


        button.addEventListener("mousemove",(e)=>{


            const rect = button.getBoundingClientRect();


            const x = e.clientX - rect.left - rect.width/2;

            const y = e.clientY - rect.top - rect.height/2;



            gsap.to(button,{

                x:x*.18,

                y:y*.18,

                duration:.3,

                ease:"power2.out"

            });


        });



        button.addEventListener("mouseleave",()=>{


            gsap.to(button,{

                x:0,

                y:0,

                duration:.5,

                ease:"elastic.out(1,.3)"

            });


        });



    });






    /* ===================================================
       ICON FLOAT
    =================================================== */


    gsap.utils.toArray(".story-icon").forEach(icon=>{


        gsap.to(icon,{

            y:-8,

            repeat:-1,

            yoyo:true,

            duration:2,

            ease:"sine.inOut"

        });


    });






    /* ===================================================
       SMOOTH LINK SCROLL
    =================================================== */


    document.querySelectorAll('a[href^="#"]').forEach(link=>{


        link.addEventListener("click",(e)=>{


            const target = document.querySelector(

                link.getAttribute("href")

            );


            if(target){


                e.preventDefault();


                target.scrollIntoView({

                    behavior:"smooth"

                });


            }


        });


    });



});