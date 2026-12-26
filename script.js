document.querySelectorAll(".year").forEach(function(el){el.textContent=new Date().getFullYear();});
function orderProduct(productName){
  var message="Hello, I am interested in "+productName+". Please share the details, available sizes and price.";
  window.open("https://wa.me/919764707673?text="+encodeURIComponent(message),"_blank","noopener");
}
(function(){
  var path=location.pathname.split("/").pop().replace(".html","");
  if(!path) path="index";
  document.querySelectorAll("nav a[data-page]").forEach(function(link){
    if(link.getAttribute("data-page")===path) link.classList.add("active");
  });
})();

document.addEventListener("DOMContentLoaded",function(){
  var feedbackForm=document.getElementById("feedbackForm");
  if(feedbackForm){
    feedbackForm.addEventListener("submit",function(event){
      event.preventDefault();
      var name=document.getElementById("feedbackName").value.trim();
      var rating=document.getElementById("feedbackRating").value;
      var message=document.getElementById("feedbackMessage").value.trim();
      if(!name||!rating||!message){feedbackForm.reportValidity();return;}
      var text="Customer Feedback - Shree Samarth Footwear%0AName: "+encodeURIComponent(name)+"%0ARating: "+encodeURIComponent(rating)+"%0AFeedback: "+encodeURIComponent(message);
      window.open("https://wa.me/919764707673?text="+text,"_blank","noopener");
    });
  }
});
