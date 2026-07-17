$(document).ready(function () {

    initMobileMenu();
    createPizzaSlice();

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function () {

        const header = $('header');
        const scrollPosition = $(window).scrollTop() + 100;

        let activeSectionIndex = 0;

        // Sombra no header ao rolar
        if (scrollPosition <= 100) {
            header.css('box-shadow', 'none');
        } else {
            header.css(
                'box-shadow',
                '5px 1px 5px rgba(0, 0, 0, 0.1)'
            );
        }


        // Identifica qual seção está aparecendo
        sections.each(function (i) {

            const section = $(this);

            const sectionTop = section.offset().top;
            const sectionBottom = sectionTop + section.outerHeight();

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {
                activeSectionIndex = i;
                return false;
            }

        });


        // Atualiza item ativo do menu
        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');

    });

    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#testimonial_chef', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    })

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 1000,
        distance: '20%'
    })
    
    const tl = gsap.timeline();

    tl.from("#logo", {
        opacity: 0,
        y: -50,
        duration: 1
    })

    .from(".title", {
        opacity: 0,
        x: -100,
        duration: 1
    })
    
    gsap.to("#btn-header", {
        scale: 1.08,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });


});
 
 