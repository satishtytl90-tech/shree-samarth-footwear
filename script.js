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
