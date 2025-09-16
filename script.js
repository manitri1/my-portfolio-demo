// DOM이 로드된 후 실행
document.addEventListener("DOMContentLoaded", function () {
  // 네비게이션 관련 기능
  initNavigation();

  // 스크롤 애니메이션
  initScrollAnimations();

  // 타이핑 애니메이션
  initTypingAnimation();

  // 폼 제출 처리
  initContactForm();

  // 스무스 스크롤
  initSmoothScroll();

  // 스크롤 인디케이터
  initScrollIndicator();

  // 스크롤 진행 표시기
  initScrollProgress();

  // 프로필 이미지 효과
  initProfileImageEffects();
});

// 네비게이션 기능 초기화
function initNavigation() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.querySelector(".navbar");

  // 햄버거 메뉴 토글
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // 네비게이션 링크 클릭 시 메뉴 닫기
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // 스크롤 시 네비게이션 스타일 변경
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(10, 25, 47, 0.95)";
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.3)";
    } else {
      navbar.style.background = "rgba(10, 25, 47, 0.85)";
      navbar.style.boxShadow = "none";
    }
  });

  // 현재 섹션에 따른 네비게이션 활성화
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section[id]");
    const scrollPos = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => link.classList.remove("active"));
        if (navLink) {
          navLink.classList.add("active");
        }
      }
    });
  });
}

// 스크롤 애니메이션 초기화
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");

        // 스킬 카드들에 순차적 애니메이션 적용
        if (entry.target.classList.contains("skills-grid")) {
          const skillCards = entry.target.querySelectorAll(".skill-card");
          skillCards.forEach((card, index) => {
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, index * 100);
          });
        }

        // 타임라인 아이템들에 순차적 애니메이션 적용
        if (entry.target.classList.contains("timeline")) {
          const timelineItems = entry.target.querySelectorAll(".timeline-item");
          timelineItems.forEach((item, index) => {
            setTimeout(() => {
              item.style.opacity = "1";
              item.style.transform = "translateX(0)";
            }, index * 200);
          });
        }

        // 목표 단계들에 순차적 애니메이션 적용
        if (entry.target.classList.contains("goals-timeline")) {
          const goalPhases = entry.target.querySelectorAll(".goal-phase");
          goalPhases.forEach((phase, index) => {
            setTimeout(() => {
              phase.style.opacity = "1";
              phase.style.transform = "translateY(0)";
            }, index * 150);
          });
        }
      }
    });
  }, observerOptions);

  // 애니메이션할 요소들 관찰
  const animateElements = document.querySelectorAll(
    ".skill-card, .personality-card, .timeline-item, .goal-phase, .value-card, .contact-method"
  );
  animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });

  // 특별한 애니메이션을 위한 요소들
  const specialElements = document.querySelectorAll(
    ".skills-grid, .timeline, .goals-timeline"
  );
  specialElements.forEach((el) => {
    observer.observe(el);
  });
}

// 타이핑 애니메이션 초기화
function initTypingAnimation() {
  const typingElement = document.querySelector(".typing-text");
  if (!typingElement) return;

  const texts = [
    "소프트웨어 개발자",
    "웹 개발자",
    "풀스택 개발자",
    "프론트엔드 개발자",
    "백엔드 개발자",
    "React 개발자",
    "JavaScript 개발자",
  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeText() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000; // 완성 후 잠시 대기
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500; // 다음 텍스트로 넘어가기 전 대기
    }

    setTimeout(typeText, typeSpeed);
  }

  // 타이핑 애니메이션 시작
  setTimeout(typeText, 1000);
}

// 연락 폼 초기화
function initContactForm() {
  const form = document.querySelector(".contact-form form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector("textarea").value;

    // 간단한 유효성 검사
    if (!name || !email || !message) {
      showNotification("모든 필드를 입력해주세요.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showNotification("올바른 이메일 주소를 입력해주세요.", "error");
      return;
    }

    // 폼 제출 시뮬레이션
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "전송 중...";
    submitBtn.disabled = true;

    setTimeout(() => {
      showNotification("메시지가 성공적으로 전송되었습니다!", "success");
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}

// 이메일 유효성 검사
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// 알림 표시
function showNotification(message, type = "info") {
  // 기존 알림 제거
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // 스타일 적용
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "success"
            ? "#10b981"
            : type === "error"
            ? "#ef4444"
            : "#3b82f6"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        font-weight: 500;
        max-width: 300px;
    `;

  document.body.appendChild(notification);

  // 애니메이션으로 표시
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // 3초 후 자동 제거
  setTimeout(() => {
    notification.style.transform = "translateX(400px)";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 3000);
}

// 스무스 스크롤 초기화
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // 네비게이션 높이 고려

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// 스크롤 인디케이터 초기화
function initScrollIndicator() {
  const scrollIndicator = document.querySelector(".scroll-indicator");
  if (!scrollIndicator) return;

  // 스크롤 인디케이터 클릭 이벤트
  scrollIndicator.addEventListener("click", function () {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  });

  // 스크롤 시 인디케이터 숨기기
  window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
      scrollIndicator.style.opacity = "0";
      scrollIndicator.style.pointerEvents = "none";
    } else {
      scrollIndicator.style.opacity = "1";
      scrollIndicator.style.pointerEvents = "auto";
    }
  });
}

// 스킬 카드 호버 효과
document.addEventListener("DOMContentLoaded", function () {
  const skillCards = document.querySelectorAll(".skill-card");

  skillCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
});

// 타임라인 아이템 호버 효과
document.addEventListener("DOMContentLoaded", function () {
  const timelineItems = document.querySelectorAll(".timeline-item");

  timelineItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateX(10px)";
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateX(0)";
    });
  });
});

// 목표 단계 호버 효과
document.addEventListener("DOMContentLoaded", function () {
  const goalPhases = document.querySelectorAll(".goal-phase");

  goalPhases.forEach((phase) => {
    phase.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.05)";
    });

    phase.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
});

// 페이지 로드 시 초기 애니메이션
window.addEventListener("load", function () {
  const heroContent = document.querySelector(".hero-content");
  const heroImage = document.querySelector(".hero-image");

  if (heroContent) {
    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(50px)";
    heroContent.style.transition = "all 1s ease";

    setTimeout(() => {
      heroContent.style.opacity = "1";
      heroContent.style.transform = "translateY(0)";
    }, 300);
  }

  if (heroImage) {
    heroImage.style.opacity = "0";
    heroImage.style.transform = "translateX(50px)";
    heroImage.style.transition = "all 1s ease";

    setTimeout(() => {
      heroImage.style.opacity = "1";
      heroImage.style.transform = "translateX(0)";
    }, 600);
  }
});

// 마우스 커서 효과 (Brittany Chiang 스타일)
document.addEventListener("DOMContentLoaded", function () {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    background: #64ffda;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    mix-blend-mode: difference;
    transition: transform 0.1s ease;
    opacity: 0;
  `;
  document.body.appendChild(cursor);

  document.addEventListener("mousemove", function (e) {
    cursor.style.left = e.clientX - 10 + "px";
    cursor.style.top = e.clientY - 10 + "px";
    cursor.style.opacity = "1";
  });

  document.addEventListener("mouseenter", function () {
    cursor.style.opacity = "1";
  });

  document.addEventListener("mouseleave", function () {
    cursor.style.opacity = "0";
  });

  // 링크에 호버 시 커서 확대
  const links = document.querySelectorAll("a, button");
  links.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      cursor.style.transform = "scale(1.5)";
    });
    link.addEventListener("mouseleave", function () {
      cursor.style.transform = "scale(1)";
    });
  });
});

// 키보드 네비게이션 지원
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    // ESC 키로 모바일 메뉴 닫기
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (navMenu.classList.contains("active")) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  }
});

// 성능 최적화를 위한 스크롤 이벤트 쓰로틀링
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// 스크롤 이벤트 최적화 적용
const optimizedScrollHandler = throttle(function () {
  // 스크롤 관련 로직들
}, 16); // 60fps

window.addEventListener("scroll", optimizedScrollHandler);

// 스크롤 진행 표시기 초기화
function initScrollProgress() {
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + "%";
  });
}

// 프로필 이미지 효과 초기화
function initProfileImageEffects() {
  const profileImage = document.querySelector(".profile-image");
  const profileWrapper = document.querySelector(".profile-image-wrapper");

  if (!profileImage || !profileWrapper) return;

  // 마우스 오버 시 색상 복원
  profileWrapper.addEventListener("mouseenter", function () {
    profileImage.style.filter = "grayscale(0%) contrast(1.1) brightness(1.1)";
  });

  profileWrapper.addEventListener("mouseleave", function () {
    profileImage.style.filter = "grayscale(100%) contrast(1.2)";
  });

  // 클릭 시 파티클 효과
  profileWrapper.addEventListener("click", function () {
    createParticleEffect(this);
  });
}

// 파티클 효과 생성
function createParticleEffect(element) {
  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 12; i++) {
    const particle = document.createElement("div");
    particle.style.cssText = `
      position: fixed;
      width: 4px;
      height: 4px;
      background: #64ffda;
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      left: ${centerX}px;
      top: ${centerY}px;
    `;

    document.body.appendChild(particle);

    const angle = (i / 12) * Math.PI * 2;
    const velocity = 50 + Math.random() * 50;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;

    let x = 0;
    let y = 0;
    let opacity = 1;

    const animate = () => {
      x += vx * 0.02;
      y += vy * 0.02;
      opacity -= 0.02;

      particle.style.transform = `translate(${x}px, ${y}px)`;
      particle.style.opacity = opacity;

      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        particle.remove();
      }
    };

    requestAnimationFrame(animate);
  }
}
