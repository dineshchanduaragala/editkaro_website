function filterVideos(category){

const videos =
document.querySelectorAll('.video-card');

videos.forEach(video=>{

if(category==='all'){
video.style.display='block';
}

else if(video.classList.contains(category)){
video.style.display='block';
}

else{
video.style.display='none';
}

});

}

const subscribeForm =
document.getElementById("subscribeForm");

if(subscribeForm){

subscribeForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Subscribed Successfully");

});

}

const contactForm =
document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Message Sent Successfully");

});

}
