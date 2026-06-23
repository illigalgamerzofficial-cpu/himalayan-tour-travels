// Welcome Message
console.log("Welcome to Himalayan Tour & Travels");

// Explore Packages Button
document.querySelector(".hero button").addEventListener("click", function () {
    document.getElementById("packages").scrollIntoView({
        behavior: "smooth"
    });
});
// Booking Form to WhatsApp

document.querySelector("form").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.querySelector('input[type="text"]').value;
    let phone = document.querySelector('input[type="tel"]').value;
    let tour = document.querySelector("select").value;
    let message = document.querySelector("textarea").value;

    let whatsappMessage =
`Name: ${name}
Phone: ${phone}
Package: ${tour}
Message: ${message}`;

    let url = "https://wa.me/917478212791?text=" + encodeURIComponent(whatsappMessage);

    window.open(url, "_blank");

});
let images = [
"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600",
"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600",
"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600"
];

let index = 0;

setInterval(function(){

    index++;

    if(index >= images.length){
        index = 0;
    }

    document.getElementById("slide").src = images[index];

},3000);