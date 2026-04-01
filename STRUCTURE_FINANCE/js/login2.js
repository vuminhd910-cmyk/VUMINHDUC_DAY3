// Chờ DOM tải xong
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Login.js đã tải');
    
    const form = document.getElementById('loginForm');
    const usernameInput = document.getElementById('loginUsername');
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');

    // Xử lý submit form
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        console.log('📝 Form đăng nhập được submit');

        // Lấy giá trị
        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        console.log('Username:', username);
        console.log('Email:', email);
        console.log('Password:', password);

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

        // Tất cả validate input passed - Kiểm tra thông tin từ localStorage
        const savedAccountJson = localStorage.getItem('userAccount');
        console.log('📦 Dữ liệu từ localStorage:', savedAccountJson);

        if (!savedAccountJson) {
            Swal.fire({
                icon: 'error',
                title: 'Tài khoản không tồn tại',
                text: 'Vui lòng đăng ký tài khoản trước'
            });
            return;
        }

        // Parse dữ liệu
        const savedAccount = JSON.parse(savedAccountJson);
        console.log('✔️ Tài khoản đã lưu:', savedAccount);

        // Kiểm tra username
        if (username !== savedAccount.username) {
            Swal.fire({
                icon: 'error',
                title: 'Tên đăng nhập sai',
                text: 'Tên đăng nhập không chính xác'
            });
            return;
        }

        // Kiểm tra email
        if (email !== savedAccount.email) {
            Swal.fire({
                icon: 'error',
                title: 'Email sai',
                text: 'Email không chính xác'
            });
            return;
        }

        // Kiểm tra password
        if (password !== savedAccount.password) {
            Swal.fire({
                icon: 'error',
                title: 'Mật khẩu sai',
                text: 'Mật khẩu không chính xác'
            });
            return;
        }

        // Tất cả thông tin đúng - Đăng nhập thành công
        console.log('🎉 Đăng nhập thành công');

        Swal.fire({
            icon: 'success',
            title: 'Đăng nhập thành công',
            text: 'Chào mừng ' + username + ' trở lại!',
            confirmButtonText: 'OK'
        }).then((result) => {
            if (result.isConfirmed) {
                // Lưu thông tin người dùng đang đăng nhập
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', username);
                localStorage.setItem('currentUserEmail', email);
                
                console.log('💾 Trạng thái đăng nhập đã lưu');

                // Xóa form
                form.reset();

                // Chuyển hướng đến trang chính
                window.location.href = 'index.html';
            }
        });
    });
}); 