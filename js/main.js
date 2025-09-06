// DOM要素の取得
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.querySelector('.scroll-top');
const heroSection = document.querySelector('.hero');
const menuCards = document.querySelectorAll('.menu-card');
const reservationForm = document.querySelector('.reservation-form');
const scrollIndicator = document.querySelector('.scroll-indicator');

// ハンバーガーメニューのトグル
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');

  // ハンバーガーメニューのアニメーション
  const bars = hamburger.querySelectorAll('.bar');
  if (hamburger.classList.contains('active')) {
    bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
  } else {
    bars[0].style.transform = 'none';
    bars[1].style.opacity = '1';
    bars[2].style.transform = 'none';
  }
});

// ナビゲーションメニューのリンククリック時の処理
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = targetSection.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }

    // モバイルメニューを閉じる
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    const bars = hamburger.querySelectorAll('.bar');
    bars[0].style.transform = 'none';
    bars[1].style.opacity = '1';
    bars[2].style.transform = 'none';
  });
});

// スクロール時の処理
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // ヘッダーの背景透明度調整
  const header = document.querySelector('.header');
  if (scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.98)';
    header.style.boxShadow = '0 2px 20px rgba(146, 160, 181, 0.1)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = 'none';
  }

  // スクロールトップボタンの表示/非表示
  if (scrollY > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  // スクロールインジケーターのフェードアウト
  if (scrollY > 100) {
    scrollIndicator.style.opacity = '0';
  } else {
    scrollIndicator.style.opacity = '1';
  }

  // フェードインアニメーション
  animateOnScroll();
});

// スクロールトップボタンのクリック処理
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// スクロールインジケーターのクリック処理
scrollIndicator.addEventListener('click', () => {
  const menuSection = document.querySelector('#menu');
  const headerHeight = document.querySelector('.header').offsetHeight;
  const targetPosition = menuSection.offsetTop - headerHeight;

  window.scrollTo({
    top: targetPosition,
    behavior: 'smooth'
  });
});

// フェードインアニメーション関数
function animateOnScroll() {
  const elements = document.querySelectorAll('.fade-in, .menu-card, .sunset-card');

  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible', 'animate');
    }
  });
}

// メニューカードのホバーエフェクト
menuCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});

// 夕焼けギャラリーカードのホバーエフェクト
const sunsetCards = document.querySelectorAll('.sunset-card');
sunsetCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1)';
  });
});

// フォーム送信処理
reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // フォームデータの取得
  const formData = new FormData(reservationForm);
  const data = Object.fromEntries(formData);

  // バリデーション
  if (!validateForm(data)) {
    return;
  }

  // 送信ボタンの状態変更
  const submitBtn = reservationForm.querySelector('.submit-button');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 送信中...';
  submitBtn.disabled = true;

  // 模擬送信処理（実際の実装では適切なAPIエンドポイントに送信）
  setTimeout(() => {
    // 成功メッセージの表示
    showNotification('予約を受け付けました。確認のメールをお送りします。', 'success');

    // フォームのリセット
    reservationForm.reset();

    // ボタンの状態を元に戻す
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 2000);
});

// フォームバリデーション関数
function validateForm(data) {
  const errors = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push('お名前を正しく入力してください');
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.push('有効なメールアドレスを入力してください');
  }

  if (!data.phone || data.phone.trim().length < 10) {
    errors.push('有効な電話番号を入力してください');
  }

  if (!data.date) {
    errors.push('希望日を選択してください');
  } else {
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      errors.push('過去の日付は選択できません');
    }
  }

  if (!data.time) {
    errors.push('希望時間を選択してください');
  }

  if (!data.guests) {
    errors.push('人数を選択してください');
  }

  if (errors.length > 0) {
    showNotification(errors.join('<br>'), 'error');
    return false;
  }

  return true;
}

// メールアドレス検証関数
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// 通知表示関数
function showNotification(message, type = 'info') {
  // 既存の通知を削除
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // 通知要素の作成
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

  // スタイルの適用
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease-out;
    `;

  notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;

  notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
    `;

  // DOMに追加
  document.body.appendChild(notification);

  // アニメーション表示
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);

  // 閉じるボタンのイベント
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  });

  // 自動で閉じる（成功メッセージは5秒、エラーメッセージは7秒）
  const autoCloseTime = type === 'success' ? 5000 : 7000;
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }
  }, autoCloseTime);
}

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', () => {
  // 初期アニメーション実行
  animateOnScroll();

  // メニューカードにフェードインクラスを追加
  menuCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });

  // フォーム入力項目のフォーカスエフェクト
  const formInputs = document.querySelectorAll('input, select, textarea');
  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', () => {
      input.parentElement.classList.remove('focused');
    });
  });

  // スムーズスクロールの設定
  document.documentElement.style.scrollBehavior = 'smooth';
});

// リサイズ時の処理
window.addEventListener('resize', () => {
  // モバイルメニューが開いている場合は閉じる
  if (window.innerWidth > 768) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    const bars = hamburger.querySelectorAll('.bar');
    bars[0].style.transform = 'none';
    bars[1].style.opacity = '1';
    bars[2].style.transform = 'none';
  }
});

// パフォーマンス最適化のためのthrottle関数
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// スクロールイベントの最適化
window.addEventListener('scroll', throttle(() => {
  const scrollY = window.scrollY;

  // ヘッダーの背景透明度調整
  const header = document.querySelector('.header');
  if (scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.98)';
    header.style.boxShadow = '0 2px 20px rgba(146, 160, 181, 0.1)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = 'none';
  }

  // スクロールトップボタンの表示/非表示
  if (scrollY > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  // スクロールインジケーターのフェードアウト
  if (scrollY > 100) {
    scrollIndicator.style.opacity = '0';
  } else {
    scrollIndicator.style.opacity = '1';
  }

  // フェードインアニメーション
  animateOnScroll();
}, 16)); // 約60fps
