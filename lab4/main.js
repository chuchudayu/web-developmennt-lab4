/* ---------- 1. 加载并解析 XML ---------- */
fetch('book.xml')
  .then(res => res.text())
  .then(str => new DOMParser().parseFromString(str, 'application/xml'))
  .then(xml => {
    const tbody = document.querySelector('#bookTable tbody');
    const books = xml.querySelectorAll('book');
    books.forEach(b => {
      const row = tbody.insertRow();
      row.insertCell().textContent = b.getAttribute('id');
      row.insertCell().textContent = b.querySelector('title').textContent;
      row.insertCell().textContent = b.querySelector('author').textContent;
      row.insertCell().textContent = b.querySelector('price').textContent;
    });
  })
  .catch(err => console.error('XML fetch/parse error:', err));

/* ---------- 2. 加载并解析 JSON ---------- */
fetch('userProfiles.json')
  .then(res => res.json())
  .then(users => {
    const tbody = document.querySelector('#userTable tbody');
    users.forEach(u => {
      const row = tbody.insertRow();
      row.insertCell().textContent = u.firstName;
      row.insertCell().textContent = u.lastName;
      row.insertCell().textContent = u.email;
      row.insertCell().textContent = u.dateOfBirth;
      row.insertCell().textContent = u.preferences.theme;
      row.insertCell().textContent = u.preferences.language;
      row.insertCell().textContent = u.preferences.notifications ? '✔' : '✘';
      row.insertCell().textContent = u.preferences.subscription ? '✔' : '✘';
    });
  })
  .catch(err => console.error('JSON fetch/parse error:', err));