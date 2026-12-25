const STORE="resultLookupDemoRecords", PASS="resultLookupDemoPassword";
const authForm=document.getElementById("authForm"), editor=document.getElementById("editor");
const password=document.getElementById("password"), authMessage=document.getElementById("authMessage");
const authButton=document.getElementById("authButton"), passwordLabel=document.getElementById("passwordLabel");
const hasPassword=()=>!!localStorage.getItem(PASS);
function refreshAuth(){passwordLabel.textContent=hasPassword()?"Admin password":"Create password";password.autocomplete=hasPassword()?"current-password":"new-password";authButton.textContent=hasPassword()?"LOG IN":"SET PASSWORD";}
refreshAuth();
authForm.addEventListener("submit",e=>{
 e.preventDefault(); const value=password.value;
 if(!hasPassword()){if(value.length<8){authMessage.textContent="Use at least 8 characters.";return;}localStorage.setItem(PASS,value);authMessage.textContent="Password created. You are logged in.";showEditor();}
 else if(value===localStorage.getItem(PASS)){authMessage.textContent="Login successful.";showEditor();}
 else authMessage.textContent="Incorrect password.";
 password.value="";
});
function showEditor(){authForm.hidden=true;editor.hidden=false;renderRecords();}
document.getElementById("logout").addEventListener("click",()=>{editor.hidden=true;authForm.hidden=false;authMessage.textContent="Logged out.";refreshAuth();});
document.getElementById("resultForm").addEventListener("submit",e=>{
 e.preventDefault();
 const item={phone:document.getElementById("phone").value.trim(),winner:document.getElementById("winner").value.trim(),ticket:document.getElementById("ticket").value.trim(),prize:document.getElementById("prize").value.trim(),draw:document.getElementById("draw").value.trim()};
 let records=getRecords(); const digits=s=>s.replace(/\D/g,"");
 const index=records.findIndex(r=>digits(r.phone)===digits(item.phone));
 if(index>=0)records[index]=item;else records.unshift(item);
 localStorage.setItem(STORE,JSON.stringify(records));
 document.getElementById("saveMessage").textContent=index>=0?"Result updated in this browser.":"Result saved in this browser.";
 e.target.reset();renderRecords();
});
function getRecords(){try{return JSON.parse(localStorage.getItem(STORE)||"[]")}catch{return []}}
function renderRecords(){
 const root=document.getElementById("records"),records=getRecords();root.innerHTML="";
 if(!records.length){root.textContent="No demo records saved yet.";return;}
 records.forEach((r,i)=>{const div=document.createElement("div");div.className="record";const info=document.createElement("div");const strong=document.createElement("strong");strong.textContent=r.winner+" · "+r.ticket;const small=document.createElement("span");small.textContent=r.phone+" — "+r.prize;info.append(strong,small);const del=document.createElement("button");del.type="button";del.textContent="Delete";del.addEventListener("click",()=>{const list=getRecords();list.splice(i,1);localStorage.setItem(STORE,JSON.stringify(list));renderRecords()});div.append(info,del);root.append(div)});
}
document.getElementById("export").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(getRecords(),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="result-records.json";a.click();URL.revokeObjectURL(a.href);});
