/* Shared client-only logic using localStorage
   Simple auth and storage utilities for demo (replace with API calls later)
*/
const Storage = {
  getUsers(){
    return JSON.parse(localStorage.getItem('db_users')||'[]');
  },
  saveUsers(users){ localStorage.setItem('db_users', JSON.stringify(users)); },
  getAllStudents(){ return JSON.parse(localStorage.getItem('db_students')||'[]'); },
  saveStudents(list){ localStorage.setItem('db_students', JSON.stringify(list)); },
  createStudent(obj){
    const s = this.getAllStudents();
    const id = 's_' + Date.now();
    s.push({ id, ...obj });
    this.saveStudents(s);
    return id;
  },
  getStudent(id){ return this.getAllStudents().find(x=>x.id===id); },
  updateStudent(id,payload){
    const s = this.getAllStudents();
    const idx = s.findIndex(x=>x.id===id);
    if (idx>-1){ s[idx] = { ...s[idx], ...payload }; this.saveStudents(s); return true; }
    return false;
  },
  deleteStudent(id){ this.saveStudents(this.getAllStudents().filter(x=>x.id!==id)); },
  getTransactions(){ return JSON.parse(localStorage.getItem('db_tx')||'[]'); },
  getAllUsers(){ return this.getUsers(); }
};

const Auth = {
  signup({name,email,password}){
    const users = Storage.getUsers();
    if (users.some(u=>u.email===email)) return false;
    users.push({ id: 'u_'+Date.now(), name, email, password }); // password stored plain for demo — replace with hashed on server
    Storage.saveUsers(users);
    return true;
  },
  login(email,password){
    return new Promise(resolve=>{
      const users = Storage.getUsers();
      const user = users.find(u=>u.email===email && u.password===password);
      if (!user) return resolve(false);
      const token = 't_'+Math.random().toString(36).slice(2,10);
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_user', JSON.stringify(user));
      resolve(true);
    });
  },
  isAuthenticated(){ return !!localStorage.getItem('auth_token'); },
  getUser(){ return JSON.parse(localStorage.getItem('auth_user')||'{}'); },
  logout(){ localStorage.removeItem('auth_token'); localStorage.removeItem('auth_user'); },
  updateProfile({name}) {
    const user = this.getUser();
    if (!user.email) return false;
    user.name = name;
    // update central storage
    const users = Storage.getUsers();
    const idx = users.findIndex(u=>u.email===user.email);
    if (idx>-1){ users[idx].name = name; Storage.saveUsers(users); localStorage.setItem('auth_user', JSON.stringify(users[idx])); return true; }
    return false;
  },
  changePassword(current, next){
    const user = this.getUser();
    const users = Storage.getUsers();
    const idx = users.findIndex(u=>u.email===user.email);
    if (idx===-1) return false;
    if (users[idx].password !== current) return false;
    users[idx].password = next;
    Storage.saveUsers(users);
    // update session
    localStorage.setItem('auth_user', JSON.stringify(users[idx]));
    return true;
  }
};

// small helper
function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[m]); }
