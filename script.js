const form = document.getElementById('attendanceForm');
const tableBody = document.getElementById('tableBody');

form.addEventListener('submit',(e)=>{

e.preventDefault();

const row = document.createElement('tr');

row.innerHTML = `
<td>${name.value}</td>
<td>${department.value}</td>
<td>${attendance.value}</td>
<td>${drink.value}</td>
<td>${fee.value}</td>
`;

tableBody.appendChild(row);

form.reset();

});
