let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat6 = document.getElementById('boat');
let nouvil = document.querySelector('.nouvil');

window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 3 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat6.style.top = value + 'px';
    boat6.style.left = value * 3 + 'px';
    nouvil.style.fontSize = value + 'px';
    if(scrollY >= 67){
        nouvil.style.fontSize = 67 + 'px';
    }
}
// يمكنك إضافة هذا الجزء داخل دالة window.onscroll
if(scrollY >= 120){
    document.querySelector('.main').style.background = 'linear-gradient(#376281, #10001f)';
} else {
    document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)';
}
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{id} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}