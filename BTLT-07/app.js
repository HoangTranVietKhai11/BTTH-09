const SUPABASE_URL = 'https://mjbhdckbpdnfdcqxygtw.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1qYmhkY2ticGRuZmRjcXh5Z3R3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODk3ODksImV4cCI6MjA3Nzk2NTc4OX0.3wyQ2gPxZaQWT3mJXUZnCUH769rz7u4rsp7BWNlS_hw';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const usersPerPage = 6;
let allUsers = []; // Biến để lưu trữ tất cả người dùng

const tableBody = document.getElementById('user-table-body');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const paginationControls = document.getElementById('pagination-controls');

// Hàm này chỉ render dữ liệu được truyền vào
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

// Hàm hiển thị một trang cụ thể từ mảng allUsers
function showPage(page) {
    const from = (page - 1) * usersPerPage;
    const to = from + usersPerPage;
    const usersForPage = allUsers.slice(from, to);
    renderUsers(usersForPage);

    // Cập nhật trạng thái 'active' cho nút phân trang
    document.querySelectorAll('.pagination li a').forEach(link => {
        link.classList.remove('active');
        if (parseInt(link.dataset.page) === page) {
            link.classList.add('active');
        }
    });
}

// Thiết lập các nút điều khiển phân trang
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

// Tìm kiếm trên dữ liệu đã tải về (phía client)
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
    paginationControls.style.display = 'none'; // Ẩn phân trang khi tìm kiếm
}


// Hàm chính: Tải tất cả người dùng và khởi tạo trang
async function fetchAllUsersAndInitialize() {
    const { data, error } = await supabaseClient
        .from('users')
        .select('*')
        .order('id', { ascending: true });

    if (error) {
        console.error('Lỗi khi tải dữ liệu:', error);
        tableBody.innerHTML = '<tr><td colspan="5">Không thể tải dữ liệu.</td></tr>';
    } else {
        allUsers = data;
        setupPagination(allUsers.length);
        showPage(1);
        paginationControls.style.display = 'flex';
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