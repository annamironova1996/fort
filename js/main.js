$(document).ready(function () {
    //открытие видео в модальном окне
    $('[data-fancybox]').fancybox({
        closeBtn: true,
    });

    // Select2 и placeholder
    function setPlaceholder(select) {
        const windowWidth = $(window).width();
        let placeholderText = 'Выберите предпочтительный способ связи*';

        if (windowWidth < 769) {
            placeholderText = 'Выберите способ связи*';
        }

        $(select).select2({
            placeholder: placeholderText,
            minimumResultsForSearch: -1,
            dropdownParent: $(select).closest('.select'),
            selectOnClose: true,
        });
    }

    // Инициализируем Select2 для всех элементов с data-id="select"
    $('[data-id="select"]').each(function () {
        setPlaceholder(this);
    });

    // Обновляем плейсхолдер при изменении размера окна
    $(window).resize(function () {
        $('[data-id="select"]').each(function () {
            $(this).select2('destroy');
            setPlaceholder(this);
        });
    });

    //мобильное меню
    $('.mobile-menu .parent').on('click', function () {
        let currentSubmenu = $(this).find('ul');

        if (currentSubmenu.is(':visible')) {
            currentSubmenu.slideUp().removeClass('active');
            $(this).removeClass('active');
        } else {
            $('.mobile-menu .parent ul').slideUp().removeClass('active');
            $('.mobile-menu .parent').removeClass('active');

            currentSubmenu.slideDown().addClass('active');
            $(this).addClass('active');
        }
    });

    //открытие моб меню
    $('.mobile-open').on('click', function () {
        $('.mobile').addClass('active');
    });
    // закрытие моб меню
    $('.mobile-close').on('click', function () {
        $('.mobile').removeClass('active');
    });

    //фон для header
    function headerAddBg() {
        if ($(window).scrollTop() > 2) {
            $('.header').addClass('header-bg');
        }
        if ($(window).scrollTop() < 2) {
            $('.header').removeClass('header-bg');
        }
    }
    headerAddBg();
    $(window).scroll(function () {
        headerAddBg();
    });

    //анимация блока с пунктами на главной
    const mainAboutCircleAnimation = document.querySelector('.main-about__circle-animation');
    if (mainAboutCircleAnimation) {
        let list = document.querySelectorAll('.main-about__list li');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    for (let i = 0; i < list.length; i++) {
                        setTimeout(() => {
                            list[i].classList.add('active');
                            setTimeout(() => {
                                list[i].classList.add('active-info');
                            }, 200);
                        }, 400 * i);
                    }
                    return;
                }
            });
        });
        observer.observe(document.querySelector('.main-about__circle-animation'));
    }

    //смена изображений при клике в блоке на главной
    $('[data-image]').on('click', function () {
        let id = $(this).data('image');
        $('.main-about__image-wrapper').removeClass('active');
        $(`#${id}`).addClass('active');
    });

    // красная обводка на описании блока слева при скролле
    $(window).on('scroll', function () {
        $('section').each(function () {
            const sectionTop = $(this).offset().top;
            const sectionBottom = sectionTop + $(this).outerHeight();
            const scrollTop = $(window).scrollTop();
            const windowHeight = $(window).height();

            if (scrollTop + windowHeight * 0.5 >= sectionTop && scrollTop <= sectionBottom) {
                $(this).find('.block-name').addClass('active');
            } else {
                $(this).find('.block-name').removeClass('active');
            }
        });
    });

    //swiper
    let swiperTablet, swiperMob;

    function initSwipers() {
        if (swiperMob) {
            swiperMob.destroy(true, true);
            swiperMob = null;
        }
        if (swiperTablet) {
            swiperTablet.destroy(true, true);
            swiperTablet = null;
        }

        if (window.innerWidth < 551) {
            swiperMob = new Swiper('.swiper-550', {
                slidesPerView: 1.005,
                autoHeight: true,
                spaceBetween: 8,
            });
        }

        if (window.innerWidth < 991) {
            swiperTablet = new Swiper('.swiper-991', {
                slidesPerView: 1.005,
                autoHeight: true,
                spaceBetween: 8,
            });
        }
    }

    initSwipers();

    $(window).on('resize', function () {
        initSwipers();
    });

    // Обработка клика по элементам
    function handleClick() {
        $('.main-values__item').on('click', function () {
            $('.main-values__item').removeClass('active');
            $(this).addClass('active');
        });
    }

    // Инициализация обработчика клика
    function initClickHandler() {
        $('.main-values__item').off('click');

        if (window.innerWidth > 990) {
            handleClick();
        }
    }

    initClickHandler();

    window.addEventListener('resize', initClickHandler);

    //иконки с фотографиями в кружке
    const circleItem = document.querySelectorAll('.circle-list li');
    if (circleItem) {
        circleItem.forEach((item, index) => {
            item.style.transform = `translateX(${-10 * index}px)`;
        });
    }

    //анимация на блоке с цифрами
    function checkVisibilityAndAnimate() {
        $('.content-advantages li').each(function () {
            const element = $(this);
            const rect = element[0].getBoundingClientRect();
            const windowHeight = $(window).height();

            if (rect.top < windowHeight * 0.8 && rect.bottom > windowHeight * 0.8) {
                if (!element.data('animated')) {
                    element.data('animated', true);

                    element.find('p b').each(function () {
                        let text = $(this).text();

                        const hasPlusSign = text.includes('+');

                        text = text.replace(/\+/g, '');
                        let originalNumber = parseInt(text, 10);
                        let targetNumber = originalNumber - 10;
                        let currentNumber = targetNumber;

                        let interval = setInterval(() => {
                            if (currentNumber < originalNumber) {
                                currentNumber++;
                                $(this).text(currentNumber + (hasPlusSign ? '+' : ''));
                            } else {
                                clearInterval(interval);

                                if (innerWidth > 769) {
                                    $(this).css({ 'text-align': 'left' });
                                    $(this).closest('p').css({
                                        left: '20px',
                                        bottom: '20px',
                                        top: 'auto',
                                        transform: 'translate(0, 0)',
                                    });
                                    $(this).closest('li').find('img').css({
                                        top: '20px',
                                    });
                                } else if (innerWidth <= 768 && innerWidth > 550) {
                                    setTimeout(() => {
                                        $(this).closest('li').find('img').css({
                                            top: '18px',
                                        });
                                        $(this).closest('p').css({
                                            bottom: '20px',
                                            top: 'auto',
                                            transform: 'translate(-50%, 0)',
                                        });
                                    }, 100);
                                } else if (innerWidth <= 550 && innerWidth > 391) {
                                    setTimeout(() => {
                                        $(this).closest('p').css({
                                            bottom: '12px',
                                            top: 'auto',
                                            transform: 'translate(-50%, 0)',
                                        });
                                        $(this).closest('li').find('img').css({
                                            top: '-20px',
                                        });
                                    }, 100);
                                } else if (innerWidth <= 391) {
                                    setTimeout(() => {
                                        $(this).closest('p').css({
                                            bottom: '12px',
                                            top: 'auto',
                                            transform: 'translate(-50%, 0)',
                                        });
                                        $(this).closest('li').find('img').css({
                                            top: '-43px',
                                        });
                                    }, 100);
                                }
                            }
                        }, 100);
                    });
                }
            }
        });
    }

    checkVisibilityAndAnimate();

    $(window).on('scroll', function () {
        checkVisibilityAndAnimate();
    });

    // padding-top для класса main
    const topMain = $('.top-main');
    const header = $('header');

    function updatePadding() {
        const heightWithPadding = header.outerHeight();

        const marginTop = parseInt(header.css('margin-top'), 10);
        const marginBottom = parseInt(header.css('margin-bottom'), 10);

        const totalHeight = heightWithPadding + marginTop + marginBottom;

        topMain.css('padding-top', totalHeight);
    }

    updatePadding();

    $(window).on('resize', function () {
        updatePadding();
    });

    //табы
    function activateTab(tab) {
        $('.tab').removeClass('active');
        $(tab).addClass('active');

        const id = $(tab).data('tab');
        $('.tab-content').removeClass('active');
        $(`#${id}`).addClass('active');
    }

    function initTabs() {
        $('.tab')
            .off('click')
            .on('click', function () {
                activateTab(this);
            });
    }

    // Инициализация вкладок при загрузке страницы
    const firstTab = $('.tab').first();
    activateTab(firstTab);
    initTabs();

    // Обработка изменения размера окна
    $(window).on('resize', function () {
        initTabs();
        const firstTab = $('.tab').first();
        activateTab(firstTab);
        $('.tabs').removeClass('active');
    });

    //анимация на странице продукта
    let lastScrollTop = 0;

    $(window).on('scroll', function () {
        if ($(window).width() > 1280) {
            let scrollTop = $(this).scrollTop();

            const element = $('.product-fixed');
            const headerHeightWithMargins = header.outerHeight(true);
            const widthElement = element.outerWidth();
            element.css('width', widthElement);

            const currentPosition = element.offset() ? element.offset().top : 0;
            const height = currentPosition - headerHeightWithMargins;
            const parentOffset = $('.product-container').offset() ? $('.product-container').offset().top : 0;

            let productElement = $('.product');
            let productOffset = productElement.offset();
            let a = productOffset ? productOffset.top + productElement.height() : 0;
            let b = element.offset() ? element.offset().top + element.outerHeight() : 0;

            let shouldSetTop = true;

            if (scrollTop > lastScrollTop) {
                if (a < b) {
                    element.css({
                        top: 'auto',
                        bottom: '0px',
                    });
                    shouldSetTop = false;
                }

                if (shouldSetTop) {
                    element.css({
                        top: scrollTop - parentOffset + headerHeightWithMargins,
                        bottom: 'auto',
                    });
                }

                const elementTop = currentPosition - $(window).scrollTop();

                if (elementTop < headerHeightWithMargins) {
                    element.addClass('active');
                }
                if (elementTop > height) {
                    element.removeClass('active');
                }
            } else {
                if (scrollTop < height) {
                    element.css({
                        top: scrollTop - parentOffset + headerHeightWithMargins,
                        bottom: 'auto',
                    });
                } else {
                    element.css({
                        top: 'auto',
                        bottom: '0px',
                    });
                }

                const elementTop = currentPosition - $(window).scrollTop();

                if (elementTop < headerHeightWithMargins) {
                    element.addClass('active');
                }
                if (elementTop > height) {
                    element.removeClass('active');
                }
            }

            lastScrollTop = scrollTop;
        }
    });

    // информация о продукте
    $('.information-top').on('click', function () {
        let parent = $(this).closest('.information');
        let content = parent.find('.information-content');

        if ($(this).hasClass('active')) {
            $(this).removeClass('active');
            content.slideUp();
        } else {
            $('.information-content').not(content).slideUp();
            content.slideToggle();
            $('.information-top').removeClass('active');
            $(this).addClass('active');
        }
    });

    $('[data-close]').on('click', function () {
        $('html').css('overflow-y', 'auto');
        let id = $(this).data('close');
        $(`[data-id="${id}"]`).removeClass('active');
    });

    // Предупреждающее окно
    let warningModal = $('[data-id="warning"]');
    if (warningModal.length) {
        $('html').css('overflow-y', 'hidden');
    } else {
        $('html').css('overflow-y', 'auto');
    }

    //плейсхолдер инпута
    $('input').each(function () {
        var initialPlaceholder = $(this).attr('placeholder');

        $(this).on('input', function () {
            if ($(this).val().length > 0) {
                $(this).attr('placeholder', '');
            } else {
                $(this).attr('placeholder', initialPlaceholder);
            }
        });
    });

    //маска телфона
    const phoneRegex = /^\+?\d{0,3}[-.\s]?\(?\d{1,4}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;

    var getInputNumbersValue = function (input) {
        return input.val().replace(/\D/g, '');
    };

    var onPhonePaste = function (e) {
        var input = $(this),
            inputNumbersValue = getInputNumbersValue(input);
        var pasted = e.originalEvent.clipboardData || window.clipboardData;
        if (pasted) {
            var pastedText = pasted.getData('Text');
            if (/\D/g.test(pastedText)) {
                input.val(inputNumbersValue);
                return;
            }
        }
    };

    var onPhoneInput = function (e) {
        var input = $(this),
            inputNumbersValue = getInputNumbersValue(input),
            selectionStart = input[0].selectionStart,
            formattedInputValue = '';

        if (input.val().length !== selectionStart) {
            if (e.originalEvent.data && /\D/g.test(e.originalEvent.data)) {
                return;
            }
        }

        if (!inputNumbersValue) {
            return input.val('');
        }

        if (['7', '8', '9'].includes(inputNumbersValue[0])) {
            if (inputNumbersValue[0] === '9') inputNumbersValue = '7' + inputNumbersValue;
            var firstSymbols = inputNumbersValue[0] === '8' ? '8' : '+7';
            formattedInputValue = firstSymbols + ' ';
            if (inputNumbersValue.length > 1) {
                formattedInputValue += '(' + inputNumbersValue.substring(1, 4);
            }
            if (inputNumbersValue.length >= 5) {
                formattedInputValue += ') ' + inputNumbersValue.substring(4, 7);
            }
            if (inputNumbersValue.length >= 8) {
                formattedInputValue += '-' + inputNumbersValue.substring(7, 9);
            }
            if (inputNumbersValue.length >= 10) {
                formattedInputValue += '-' + inputNumbersValue.substring(9, 11);
            }
        } else {
            formattedInputValue = '+7' + inputNumbersValue.substring(0, 16);
        }
        input.val(formattedInputValue);
    };

    var onPhoneKeyDown = function (e) {
        var inputValue = getInputNumbersValue($(this));
        var maxLength = 11;

        if (inputValue.length >= maxLength && e.keyCode !== 8) {
            e.preventDefault();
        }

        if (e.keyCode === 8 && inputValue.length === 1) {
            $(this).val('');
        }
    };

    $('input[data-input="tel"]').on('keydown', onPhoneKeyDown);
    $('input[data-input="tel"]').on('input', function () {
        const value = $(this).val();
        if (phoneRegex.test(value)) {
            $(this).attr('data-tel-input', true);
            onPhoneInput.call(this, event);
        } else {
            $(this).removeAttr('data-tel-input');
        }
    });
    $('input[data-input="tel"]').on('paste', onPhonePaste);

    //файлы в инпут file
    let selectedFiles = [];

    $('[type="file"]').on('change', function () {
        const files = this.files;
        const fileList = $('.fileds-results');
        fileList.empty();

        $('.fileds-result').removeClass('error');
        $('.form-error').removeClass('active');

        for (let i = 0; i < files.length; i++) {
            if (files[i].size > 1 * 1024 * 1024) {
                fileList.append(`
                    <div class="fileds-result error">
                        <span>${files[i].name} (Размер превышает 105 МБ)</span>
                        <button class="delete-btn" data-index="${selectedFiles.length}"></button>
                    </div>
                `);

                $('.form-error').addClass('active');
                continue;
            }

            selectedFiles.push(files[i]);
            fileList.append(`
                <div class="fileds-result">
                    <span>${files[i].name}</span>
                    <button class="delete-btn" data-index="${selectedFiles.length - 1}"></button>
                </div>
            `);
        }

        toggleActiveClass(fileList);

        updateDeleteButtons();
    });

    function updateDeleteButtons() {
        $('.delete-btn').on('click', function () {
            const index = $(this).data('index');
            selectedFiles.splice(index, 1);

            const fileList = $('.fileds-results');
            fileList.empty();
            selectedFiles.forEach((file, i) => {
                fileList.append(`
                    <div class="fileds-result">
                        <span>${file.name}</span>
                        <button class="delete-btn" data-index="${i}"></button>
                    </div>
                `);
            });

            if (selectedFiles.length === 0) {
                $('.form-error').removeClass('active');
            }

            toggleActiveClass(fileList);

            updateDeleteButtons();
        });
    }

    function toggleActiveClass(fileList) {
        if (fileList.children().length > 0) {
            fileList.addClass('active');
        } else {
            fileList.removeClass('active');
        }
    }

    //кастомный таб на страницы фарма
    $(document).on('click', '.form-tab', function () {
        if ($(this).is(':first-child')) {
            $(this).parent().removeClass('active');
        } else if ($(this).is(':last-child')) {
            $(this).parent().addClass('active');
        }
    });
});
