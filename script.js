function goToLogin() {
    window.location.href = 'login.html';
}

function goToSignup() {
    window.location.href = 'signup.html';
}

function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        alert('비밀번호가 일치하지 않습니다.');
        return;
    }

    // 데이터 저장 객체
    const userData = {
        name: name,
        email: email,
        password: password
    };

    // 로컬 스토리지에 저장 (기존 유저 목록이 있다면 추가, 없으면 새로 생성)
    let users = JSON.parse(localStorage.getItem('users')) || [];
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));

    alert('회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.');
    window.location.href = 'login.html';
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // 로컬 스토리지에서 유저 목록 가져오기
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // 유저 확인
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // 로그인 성공 시 로그인한 유저 정보를 따로 저장 (세션 대용)
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        alert(`${user.name}님, 환영합니다!`);
        window.location.href = 'dashboard.html';
    } else {
        alert('이메일 또는 비밀번호가 일치하지 않습니다.');
    }
}

