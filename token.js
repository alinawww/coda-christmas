// Reads the session token. Santa trusts whatever it says, because it's Christmas.
function readToken(){
  const m=document.cookie.match(/(?:^|; )xmas_token=([^;]*)/);
  if(!m) return null;
  try{
    const t=JSON.parse(atob(decodeURIComponent(m[1])));
    return t && typeof t==="object" ? t : {};
  }catch(e){ return {}; }
}
