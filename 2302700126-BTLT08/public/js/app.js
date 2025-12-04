// Không cần import Supabase client ở đây nữa vì dữ liệu được lấy từ API của Node server
// const supabaseClient ... (XÓA)

const usersPerPage = 6;
let allUsers = []; 

const tableBody = document.getElementById('user-table-body');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const paginationControls = document.getElementById('pagination-controls');

// --- THÊM CHỨC NĂNG LOGOUT ---
// Thêm nút logout vào Header trong file index.html hoặc inject bằng JS
const header = document.querySelector('.header');
const logoutBtn = document.createElement('a');
logoutBtn.href = '/auth/logout';
logoutBtn.innerText = 'Logout';
logoutBtn.style.marginLeft = 'auto'; // Đẩy sang phải
logoutBtn.style.color = '#dc3545';
logoutBtn.style.textDecoration = 'none';
logoutBtn.style.fontWeight = 'bold';
header.appendChild(logoutBtn);


// Hàm này chỉ render dữ liệu được truyền vào (Giữ nguyên)
function renderUsers(users) {
    tableBody.innerHTML = '';
    if (!users || users.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Không tìm thấy kết quả nào.</td></tr>';
        return;
    }
    users.forEach(user => {
        const row = `
            <tr>
                <td>${user.id}</td>
                <td>${user.first_name}</td>
                <td>${user.last_name}</td>
                <td>${user.email}</td>
                <td><img src="${user.avatar}" alt="${user.first_name}"></td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Các hàm showPage, setupPagination, handleClientSearch (Giữ nguyên như cũ)
function showPage(page) {
    const from = (page - 1) * usersPerPage;
    const to = from + usersPerPage;
    const usersForPage = allUsers.slice(from, to);
    renderUsers(usersForPage);

    document.querySelectorAll('.pagination li a').forEach(link => {
        link.classList.remove('active');
        if (parseInt(link.dataset.page) === page) {
            link.classList.add('active');
        }
    });
}

function setupPagination(totalUsers) {
    paginationControls.innerHTML = '';
    const totalPages = Math.ceil(totalUsers / usersPerPage);
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
        const isActive = (i === 1) ? 'active' : '';
        const pageLink = `<li><a class="${isActive}" data-page="${i}">${i}</a></li>`;
        paginationControls.innerHTML += pageLink;
    }
}

function handleClientSearch(event) {
    event.preventDefault();
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (searchTerm === '') {
        setupPagination(allUsers.length);
        showPage(1);
        paginationControls.style.display = 'flex';
        return;
    }
    
    const filteredUsers = allUsers.filter(user =>
        user.first_name.toLowerCase().includes(searchTerm) ||
        user.last_name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
    );
    
    renderUsers(filteredUsers);
    paginationControls.style.display = 'none';
}

// --- THAY ĐỔI CHÍNH: GỌI API THAY VÌ SUPABASE TRỰC TIẾP ---
async function fetchAllUsersAndInitialize() {
    try {
        // Gọi về chính server Node.js của mình
        const response = await fetch('/api/users');
        
        // Nếu chưa login (401 hoặc redirect), trình duyệt sẽ tự xử lý hoặc redirect ở server
        if (!response.ok) {
            throw new Error('Chưa đăng nhập hoặc lỗi server');
        }

        const data = await response.json();
        allUsers = data;
        setupPagination(allUsers.length);
        showPage(1);
        paginationControls.style.display = 'flex';

    } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error);
        tableBody.innerHTML = '<tr><td colspan="5">Vui lòng đăng nhập lại.</td></tr>';
        // Có thể redirect thủ công nếu cần
        // window.location.href = '/login.html';
    }
}

document.addEventListener('DOMContentLoaded', fetchAllUsersAndInitialize);
searchForm.addEventListener('submit', handleClientSearch);
searchInput.addEventListener('input', (event) => {
    if (event.target.value.trim() === '') {
        setupPagination(allUsers.length);
        showPage(1);
        paginationControls.style.display = 'flex';
    }
});
paginationControls.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') {
        event.preventDefault();
        const page = parseInt(event.target.dataset.page, 10);
        if (page) {
            showPage(page);
        }
    }
});