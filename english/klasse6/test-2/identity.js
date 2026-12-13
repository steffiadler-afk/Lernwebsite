export function requireTest2Student(){
 const name=sessionStorage.getItem('test2Student')||'';
 if(!/^[\p{L}\p{M}][\p{L}\p{M}'’\-]{1,48}[\p{L}\p{M}]$/u.test(name)){
  location.replace('./login.html');return false;
 }
 localStorage.setItem('studentName',name);localStorage.setItem('studentClass','6g');
 return true;
}
