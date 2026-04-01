// Lấy các phần tử từ HTML
const form = document.getElementById('registerForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

// Hàm kiểm tra tên đăng nhập không để trống
function checkUsernameEmpty(username) {
    return username.trim() === '';
}

// Hàm kiểm tra email
function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

// Hàm kiểm tra email không để trống
function checkEmailEmpty(email) {
    return email.trim() === '';
}

// Hàm kiểm tra mật khẩu không để trống
function checkPasswordEmpty(password) {
    return password.trim() === '';
}

// Hàm kiểm tra mật khẩu tối thiểu 6 ký tự
function checkPasswordLength(password) {
    return password.length < 6;
}

// Hàm kiểm tra xác nhận mật khẩu không để trống
function checkConfirmPasswordEmpty(confirmPassword) {
    return confirmPassword.trim() === '';
}

// Hàm kiểm tra mật khẩu xác nhận có khớp không
function checkPasswordMatch(password, confirmPassword) {
    return password !== confirmPassword;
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
    
    if (checkPasswordLength(passwordInput.value)) {
        showErrorAlert("Mật khẩu yếu", "Mật khẩu phải tối thiểu 6 ký tự trở lên");
        return false;
    }

    // Kiểm tra xác nhận mật khẩu
    if (checkConfirmPasswordEmpty(confirmPasswordInput.value)) {
        showErrorAlert("Xác nhận mật khẩu trống", "Xác nhận mật khẩu không được để trống, vui lòng nhập lại mật khẩu");
        return false;
    } 
    
    if (checkPasswordMatch(passwordInput.value, confirmPasswordInput.value)) {
        showErrorAlert("Mật khẩu không khớp", "Mật khẩu xác nhận phải khớp với mật khẩu ban đầu");
        return false;
    }

    return true;
}

// Xử lý khi nhấn nút đăng ký
form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Validate form
    if (validateForm()) {
        // Tạo object chứa thông tin người dùng
        const userAccount = {
            username: usernameInput.value,
            email: emailInput.value,
            password: passwordInput.value
        };

        // Lưu thông tin vào localStorage
        localStorage.setItem('userAccount', JSON.stringify(userAccount));

        console.log('Tài khoản đã được lưu:', userAccount);

        // Đăng ký thành công
        showSuccessAlert("Đăng ký thành công", "Tài khoản của bạn đã được tạo thành công!");
        
        // Xóa form
        form.reset();
        
        // Sau 2 giây điều hướng sang trang đăng nhập
        setTimeout(function() {
            window.location.href = './login.html';
        }, 2000);
    }
});

console.log('Register.js đã được tải'); 