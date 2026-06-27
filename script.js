// HTML에서 버튼 요소 가져오기
const actionBtn = document.getElementById('action-btn');

// 버튼 클릭 이벤트 리스너 추가
actionBtn.addEventListener('click', function() {
    // 계획하셨던 window.location.href 방식을 사용해 페이지 이동
    alert('소개 페이지로 이동합니다!');
    window.location.href = 'about.html';
});