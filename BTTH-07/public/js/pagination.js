// public/js/pagination.js

document.addEventListener('DOMContentLoaded', () => {
    // Tìm div container của các nút phân trang
    const paginationContainer = document.getElementById('pagination-container');

    if (paginationContainer) {
        // Lắng nghe sự kiện click
        paginationContainer.addEventListener('click', async (event) => {
            // Chỉ xử lý nếu click vào thẻ <a> có class 'page-link'
            if (event.target.tagName === 'A' && event.target.classList.contains('page-link')) {
                // 1. Ngăn trình duyệt tải lại trang
                event.preventDefault();

                const link = event.target;
                const url = link.href;

                // Bỏ qua nếu link bị 'disabled'
                if (link.parentElement.classList.contains('disabled')) {
                    return;
                }

                try {
                    // 2. Gọi fetch đến URL và thêm cờ '?ajax=true'
                    // (Nếu URL đã có query, dùng '&', nếu chưa, dùng '?')
                    const ajaxUrl = url.includes('?') ? `${url}&ajax=true` : `${url}?ajax=true`;
                    
                    const response = await fetch(ajaxUrl);
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const data = await response.json(); // Nhận JSON từ controller

                    // 3. Cập nhật HTML của hai container
                    document.getElementById('product-list-container').innerHTML = data.productsHtml;
                    document.getElementById('pagination-container').innerHTML = data.paginationHtml;

                    // 4. (Tùy chọn) Cập nhật URL trên thanh địa chỉ
                    window.history.pushState(null, '', url);

                } catch (error) {
                    console.error('Fetch error:', error);
                    // Nếu lỗi, chỉ cần tải lại trang theo cách thông thường
                    window.location.href = url;
                }
            }
        });
    }
});