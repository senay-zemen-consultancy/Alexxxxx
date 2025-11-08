const holded = document.getElementById("holded");
const h = document.getElementById("h");

holded.addEventListener("touchstart", () => {
  holdTimeout = setTimeout(() => {
   window.alert('አሻራዎን በሚገባ ሁኔታ አስገብተዋል!');
  }, 5000);
});

