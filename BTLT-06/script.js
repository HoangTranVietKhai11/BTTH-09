
fetch('https://reqres.in/api/users?page=1')
  .then(response => response.json())
  .then(data => {
    const users = data.data; 
    const tableBody = document.querySelector('#userTable tbody');

    users.forEach(user => {
      const row = `
        <tr>
          <td>${user.id}</td>
          <td>${user.first_name} ${user.last_name}</td>
          <td>${user.email}</td>
          <td><img src="${user.avatar}" alt="Avatar"></td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  })
  .catch(error => console.error('Lỗi khi tải dữ liệu:', error));
