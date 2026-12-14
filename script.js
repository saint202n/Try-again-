
function toggleMenu(){document.querySelector('.nav-links')?.classList.toggle('show')}
function sendToWildeye(event, formId, heading){
  event.preventDefault();
  const form=document.getElementById(formId);
  const data=new FormData(form);
  let message=heading+"\n\n";
  for(const [key,value] of data.entries()){message+=key+": "+value+"\n";}
  const url="https://wa.me/263777801283?text="+encodeURIComponent(message);
  window.open(url,"_blank");
}
