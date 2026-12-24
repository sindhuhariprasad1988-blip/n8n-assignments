// Special characters email design-ah kedukkaama paathukkum
const safe = (v) => String(v ?? '-')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Sheet-la irundhu vandha ella rows
const students = $input.all().map((item) => item.json);

// Ovvoru student-kum table-la oru row
const rows = students.map((s, i) =>
  `<tr><td>${i + 1}</td><td>${safe(s.Name)}</td><td>${safe(s.Course)}</td><td>${safe(s.Fee_Paid)}</td></tr>`
).join('');

const subject = `Student Data Summary - ${students.length} students`;

const body = `
<p>Hi,</p>
<p>Here is the latest data from the sheet. Total students: <b>${students.length}</b></p>
<table border="1" cellpadding="8" style="border-collapse:collapse">
  <tr style="background:#e8f0fe"><th>No</th><th>Name</th><th>Course</th><th>Status</th></tr>
  ${rows}
</table>
<p>Regards,<br>Your Automation Bot</p>`;

return [{ json: { subject, body } }];
