const STORE = "resultLookupDemoRecords";
const form = document.getElementById("searchForm");
const result = document.getElementById("result");
const message = document.getElementById("searchMessage");
document.getElementById("year").textContent = new Date().getFullYear();
function cleanPhone(value){return value.replace(/\D/g,"");}
form.addEventListener("submit", event => {
  event.preventDefault();
  result.hidden = true;
  const phone = cleanPhone(document.getElementById("mobile").value);
  if(phone.length < 8){message.textContent = "Please enter a valid mobile number.";return;}
  message.textContent = "Searching your result…";
  setTimeout(() => {
    let records = [];
    try { records = JSON.parse(localStorage.getItem(STORE) || "[]"); } catch {}
    const match = records.find(item => cleanPhone(item.phone) === phone);
    if(!match){message.textContent = "No result found for this number in this demo.";return;}
    message.textContent = "";
    result.innerHTML = `
      <div class="result-head"><h2>Result details</h2><p>Administrator-entered information · Not independently verified</p></div>
      <div class="result-body">
        <div class="result-row"><span>Winner name</span><strong>${escapeHTML(match.winner)}</strong></div>
        <div class="result-row"><span>Ticket number</span><strong>${escapeHTML(match.ticket)}</strong></div>
        <div class="result-row"><span>Prize details</span><strong>${escapeHTML(match.prize)}</strong></div>
        ${match.draw ? `<div class="result-row"><span>Draw / date</span><strong>${escapeHTML(match.draw)}</strong></div>` : ""}
      </div>`;
    result.hidden = false;
  }, 700);
});
function escapeHTML(value){return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
