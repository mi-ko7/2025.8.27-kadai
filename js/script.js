document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const drawerMenu = document.getElementById('drawer-menu');
    const closeButton = document.getElementById('close-button');
    const overlay = document.getElementById('overlay');

    // ハンバーガーアイコンをクリックしたらメニューとオーバーレイを表示
    hamburger.addEventListener('click', () => {
        drawerMenu.classList.add('is-active');
        overlay.classList.add('is-active');
    });

    // 閉じるボタンかオーバーレイをクリックしたらメニューとオーバーレイを非表示
    closeButton.addEventListener('click', () => {
        drawerMenu.classList.remove('is-active');
        overlay.classList.remove('is-active');
    });

    overlay.addEventListener('click', () => {
        drawerMenu.classList.remove('is-active');
        overlay.classList.remove('is-active');
    });
});