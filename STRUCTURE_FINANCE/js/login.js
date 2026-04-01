// Lấy các phần tử từ HTML
const form = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// Hàm kiểm tra tên đăng nhập không để trống
function checkUsernameEmpty(username) {
    return username.trim() === '';
}

// Hàm kiểm tra email không để trống
function checkEmailEmpty(email) {
    return email.trim() === '';
}

// Hàm kiểm tra email đúng định dạng
function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

// Hàm kiểm tra mật khẩu không để trống
function checkPasswordEmpty(password) {
    return password.trim() === '';
}

// Hàm hiển thị thông báo lỗi
function showErrorAlert(title, message) {
    Swal.fire({
        icon: "error",
        title: title,
        text: message,
        confirmButtonText: "OK"
    });
}

// Hàm hiển thị thông báo thành công
function showSuccessAlert(title, message) {
    Swal.fire({
        icon: "success",
        title: title,
        text: message,
        confirmButtonText: "OK"
    });
}

// Hàm kiểm tra tài khoản có tồn tại không
function checkAccountExists(username, email, password) {
    const storedAccount = localStorage.getItem('userAccount');
    
    if (!storedAccount) {
        return false;
    }
    
    const userAccount = JSON.parse(storedAccount);
    
    // Kiểm tra xem tất cả thông tin (username, email, password) có khớp không
    if (userAccount.username === username && 
        userAccount.email === email && 
        userAccount.password === password) {
        return true;
    }
    
    return false;
}

// Hàm validate form
function validateForm() {
    // Kiểm tra tên đăng nhập
    if (checkUsernameEmpty(usernameInput.value)) {
        showErrorAlert("Tên đăng nhập trống", "Tên đăng nhập không được để trống, vui lòng nhập tên đăng nhập");
        return false;
    }

    // Kiểm tra email
    if (checkEmailEmpty(emailInput.value)) {
        showErrorAlert("Email trống", "Email không được để trống, vui lòng nhập email");
        return false;
    }
    
    if (!validateEmail(emailInput.value)) {
        showErrorAlert("Email không hợp lệ", "Email phải đúng định dạng (ví dụ: example@mail.com)");
        return false;
    }

    // Kiểm tra mật khẩu
    if (checkPasswordEmpty(passwordInput.value)) {
        showErrorAlert("Mật khẩu trống", "Mật khẩu không được để trống, vui lòng nhập mật khẩu");
        return false;
    }

    // Kiểm tra tài khoản có tồn tại không
    if (!checkAccountExists(usernameInput.value, emailInput.value, passwordInput.value)) {
        showErrorAlert("Đăng nhập thất bại", "Tên đăng nhập, email hoặc mật khẩu không chính xác");
        return false;
    }

    return true;
}

// Xử lý khi nhấn nút đăng nhập
form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Validate form
    if (validateForm()) {
        // Đăng nhập thành công
        showSuccessAlert("Đăng nhập thành công", "Bạn đã đăng nhập thành công!");
        
        // Xóa form
        form.reset();
        
        // Chuyển hướng ngay lập tức đến trang chủ
        window.location.href = './index.html';
    }
});

console.log('Login.js đã được tải'); 