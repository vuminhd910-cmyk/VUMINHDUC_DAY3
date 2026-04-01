// Chờ DOM tải xong
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Register.js đã tải');
    
    const form = document.getElementById('registerForm');
    const usernameInput = document.getElementById('regUsername');
    const emailInput = document.getElementById('regEmail');
    const passwordInput = document.getElementById('regPassword');
    const confirmPasswordInput = document.getElementById('regConfirmPassword');

    // Xử lý submit form
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        console.log('📝 Form được submit');

        // Lấy giá trị
        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();

        console.log('Username:', username);
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('ConfirmPassword:', confirmPassword);

        // Validate username
        if (!username) {
            Swal.fire({
                icon: 'error',
                title: 'Tên đăng nhập trống',
                text: 'Vui lòng nhập tên đăng nhập'
            });
            return;
        }

        // Validate email - không để trống
        if (!email) {
            Swal.fire({
                icon: 'error',
                title: 'Email trống',
                text: 'Vui lòng nhập email'
            });
            return;
        }

        // Validate email - định dạng
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Swal.fire({
                icon: 'error',
                title: 'Email không hợp lệ',
                text: 'Vui lòng nhập email đúng định dạng (ví dụ: user@gmail.com)'
            });
            return;
        }

        // Validate password - không để trống
        if (!password) {
            Swal.fire({
                icon: 'error',
                title: 'Mật khẩu trống',
                text: 'Vui lòng nhập mật khẩu'
            });
            return;
        }

        // Validate password - độ dài tối thiểu 6 ký tự
        if (password.length < 6) {
            Swal.fire({
                icon: 'error',
                title: 'Mật khẩu yếu',
                text: 'Mật khẩu phải tối thiểu 6 ký tự trở lên'
            });
            return;
        }

        // Validate confirm password - không để trống
        if (!confirmPassword) {
            Swal.fire({
                icon: 'error',
                title: 'Xác nhận mật khẩu trống',
                text: 'Vui lòng nhập xác nhận mật khẩu'
            });
            return;
        }

        // Validate confirm password - phải khớp
        if (password !== confirmPassword) {
            Swal.fire({
                icon: 'error',
                title: 'Mật khẩu không khớp',
                text: 'Mật khẩu xác nhận phải khớp với mật khẩu ban đầu'
            });
            return;
        }

        // Tất cả validate passed - Lưu vào localStorage
        const userAccount = {
            username: username,
            email: email,
            password: password
        };

        localStorage.setItem('userAccount', JSON.stringify(userAccount));
        console.log('💾 Tài khoản đã lưu vào localStorage:', userAccount);

        // Hiển thị thông báo thành công
        Swal.fire({
            icon: 'success',
            title: 'Đăng ký thành công',
            text: 'Tài khoản của bạn đã được tạo. Vui lòng đăng nhập!',
            confirmButtonText: 'OK'
        }).then((result) => {
            if (result.isConfirmed) {
                // Xóa form
                form.reset();
                
                // Chuyển hướng đến trang đăng nhập
                window.location.href = 'login2.html'; 
            }
        });
    });
}); 