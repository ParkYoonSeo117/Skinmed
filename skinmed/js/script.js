$(function() {
  // 기본 슬라이드 설정
  $('.visual .slide').slick({
      arrows: false,  //화살표
      dots: false, //인디케이트 해제
      fade: true,//페이드효과
      autoplay:true, //자동재생
      autoplaySpeed: 3500, //재생시간
      pauseOnHover: false,
      pauseOnFocus: false
  });

  // Splitting.js 초기화
  Splitting();

  // scrolla 애니메이션 설정
  $('.animate').scrolla({
    mobile: true, //모바일버전시 활성화
    once: false //스크롤시 딱 한번만 하고싶을땐 true
  });

  // gnb 드롭다운
  $('.gnb > li > a').on('mouseenter focus', function(){
    let gnbIndex = $('.gnb > li > a').index($(this));
    $('.gnb .inner').removeClass('on');
    $('.gnb .inner:eq('+ gnbIndex + ')').addClass('on');
  });

  $('header').on('mouseleave blur', function(){
    $('.gnb .inner').removeClass('on');
  });

  // 스크롤 이벤트 처리
  const $window = $(window);
  const $document = $(document);

  // checkScroll 함수: 각 섹션을 스크롤 위치에 맞춰 애니메이션 처리
  function checkScroll() {
    const scrollPos = $window.scrollTop();
    
    // 각 구간에 맞춰 클래스를 추가하거나 제거하는 함수들
    if (scrollPos > 500) {
      $('.banner').addClass('on');
    } else {
      $('.banner').removeClass('on');
    }

    if (scrollPos > 1000) {
      $('.con1 .inner .bottom').addClass('on');
    } else {
      $('.con1 .inner .bottom').removeClass('on');
    }

    if (scrollPos > 1200 && !$('.con1 h3').hasClass('on')) {
      $('.con1 h3').addClass('on');
    }

    if (scrollPos > 1700) {
      $('.contents').addClass('on');
    } else {
      $('.contents').removeClass('on');
    }

    if (scrollPos > 2000 && !$('.con2 .inner .header').hasClass('on')) {
      $('.con2 .inner .header').addClass('on');
    }

    let listItems = $('.con2 .inner .bottom .list');

    $(window).on('scroll', function () {
      let scrollPos = $(window).scrollTop();
    
      listItems.each(function (i) {
        let trigger = 2500 + i * 500; // 2500, 3000, 3500 순서대로
    
        // 'on' 클래스가 없을 때만 추가하여 애니메이션 반복 방지
        if (scrollPos > trigger && !$(this).hasClass('on')) {
          $(this).addClass('on');
        }
      });
    });

    if (scrollPos > 4490 && !$('.con3').hasClass('on')) {
      $('.con3').addClass('on');
    }

    if (scrollPos > 5120 && !$('.news').hasClass('on')) {
      $('.news').addClass('on');
    }

    if (scrollPos > 5745 && !$('.con4').hasClass('on')) {
      $('.con4').addClass('on');
    }
  }
  // 스크롤 이벤트 발생 시 checkScroll 호출
  $window.on('scroll', checkScroll);
  // 문서가 로드되었을 때 checkScroll 한 번 실행
  checkScroll();


  // 뉴스룸과 노티스 클릭시 전환
  $('.newsroom').click(function() {
    $('.notice').removeClass('active');
    $(this).addClass('active');
    $('.notice-slide').hide();
    $('.news-slide').show();
    $('.news-slide').slick('setPosition'); // slick 재배치
  });

  $('.notice').click(function() {
    $('.newsroom').removeClass('active');
    $(this).addClass('active');
    $('.news-slide').hide();
    $('.notice-slide').show();
    $('.notice-slide').slick('setPosition'); // slick 재배치
  });

  $('.news-slide, .notice-slide').slick({
    infinite: false,  // 무한 스크롤 비활성화
    slidesToShow: 2,  // 한 화면에 2개의 슬라이드를 표시
    slidesToScroll: 1,  // 한 번에 1개씩 슬라이드 이동
    dots: false,  // 인디케이터(점) 표시 비활성화
    arrows: false,  // 화살표 표시 비활성화
    variableWidth: true,
  });

  // contents 반응형 변환
  const tabData = [
    {
      num: "01",
      title: "폭넓은 연구 분야",
      desc: "화장품 개발에 그치지 않고 의약품 개발 연구까지<br>혁신적인 연구와 폭넓은 기술 개발을 전개합니다.",
      img: "img/sec3_swiper.png",
      alt: "폭넓은 연구 분야 이미지"
    },
    {
      num: "02",
      title: "50여명의 전문가",
      desc: "권위있는 5개 대학병원 교수진과 피부과 전문의 및<br>연구원. 한의학 교수 등 피부 전문가들이 아름답고<br>건강한 피부를 위해 모였습니다.",
      img: "img/sec3_swiper2.png",
      alt: "50여명의 전문가 이미지"
    },
    {
      num: "03",
      title: "KGMP 인증 생산 시설",
      desc: "국내 소수의 회사만이 보유한<br>'KGMP 인증'받은 자체 생산 시설 보유",
      img: "img/sec3_swiper3.png",
      alt: "KGMP 인증 생산 시설 이미지"
    }
  ];
  
  // 초기 PC 구조 저장
  let originalTopHTML = null;
  
  // PC: 클릭 시 콘텐츠 변경
  function setupTabSwitching() {
    $('.inner .bottom ul li').on('click', function () {
      const index = $(this).index();
      const selected = tabData[index];
  
      $('.inner .top .left .num').text(selected.num);
      $('.inner .top .left .title h3').text(selected.title);
      $('.inner .top .left .title p').html(selected.desc);
      $('.inner .top .right img').attr('src', selected.img).attr('alt', selected.alt);
  
      $('.inner .bottom ul li').removeClass('active');
      $(this).addClass('active');
  
      const $title = $('.inner .top .left .title');
      $title.removeClass('animate');
      void $title[0].offsetWidth;
      $title.addClass('animate');
    });
  }
  
  // 모바일: 모든 콘텐츠 펼쳐진 형태로
  function setupMobileView() {
    const $contents = $('.contents .inner');
  
    // 최초 실행 시 PC 구조 저장
    if (!originalTopHTML) {
      originalTopHTML = $contents.find('.top').first().prop('outerHTML');
    }
  
    // 기존 top 제거
    $contents.find('.top').remove();
  
    // tabData 기반으로 펼친 구조 생성
    const moSections = tabData.map(item => {
      return `
        <div class="top">
          <div class="left">
            <span class="num">${item.num}</span>
            <div class="title">
              <h3>${item.title}</h3>
              <p>${item.desc}</p>
            </div>
          </div>
          <div class="right">
            <img src="${item.img}" alt="${item.alt}">
          </div>
        </div>
      `;
    }).join('');

    $contents.prepend(moSections);
    $('.contents .inner .bottom').hide();
  }
  
  // PC 구조로 복원
  function restorePCView() {
    const $contents = $('.contents .inner');
  
    // 현재 .top이 여러 개면 모바일 구조이므로 복원 필요
    const topCount = $contents.find('.top').length;
  
    if (topCount > 1 && originalTopHTML) {
      $contents.find('.top').remove();
      $contents.prepend(originalTopHTML); // 최초 저장한 PC 구조 복원
      $('.inner .bottom').show();
      setupTabSwitching(); // 클릭 이벤트 다시 연결
    }
  }
  
  // 초기 로드 시
  $(document).ready(function () {
    if (window.innerWidth > 1024) {
      setupTabSwitching();
    } else {
      setupMobileView();
    }
  });
  
  // 창 크기 변경 시 대응
  $(window).resize(function () {
    if (window.innerWidth > 1024) {
      restorePCView();
    } else {
      setupMobileView();
    }
  });  




  // header scroll 처리
  let lastScroll = 0;
  $(window).on('scroll', function () {
    const scroll = $(this).scrollTop();
    if (scroll === 0) {
      $('header').removeClass('on hide');
      $('.logo img').attr('src', 'img/logo.png'); // 원래 로고
    } else if (scroll < lastScroll) {
      $('header').addClass('on').removeClass('hide');
      $('.logo img').attr('src', 'img/logo_black.png'); // 블랙 로고
    } else {
      $('header').removeClass('on').addClass('hide');
      $('.logo img').attr('src', 'img/logo.png'); // 원래 로고
    }
    lastScroll = scroll;
  });

  // scrollTopBtn 클릭 시 부드럽게 최상단 이동
  const btn = document.querySelector('.scrollTopBtn');
  let last = 0;

  window.addEventListener('scroll', () => {
    const curr = window.scrollY;
    btn.classList.toggle('show', curr > 300 && curr < last);
    last = curr;
  });

  btn.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  // family 부분
  $('.bottom p').on('click', function (e) {
    e.preventDefault(); // 기본 이벤트(위로 튕김) 방지
    $('.family-links').slideToggle(200);
    $(this).toggleClass('active');
  });
});

// marquee 스크롤 이벤트 처리
$(window).on('scroll', function() {
  const scrollTop = $(window).scrollTop();
  const windowHeight = $(window).height();
  const bannerOffset = $('.banner').offset().top;

  if (scrollTop + windowHeight > bannerOffset + 100) {
    $('.banner').addClass('active');
  }
});

// con3
window.addEventListener('scroll', () => {
  const con3 = document.querySelector('.con3 .inner .header');
  const con3Top = con3.getBoundingClientRect().top;

  if (con3Top < window.innerHeight * 0.8) {
    con3.classList.add('on');
  }
});

// con1 나오게 
document.addEventListener('DOMContentLoaded', function () {
  const animatedItems = document.querySelectorAll('[data-animate="motion"]');

  function animateOnScroll() {
    animatedItems.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        el.classList.add('on');
      }
    });
  }

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // 초기 실행
});