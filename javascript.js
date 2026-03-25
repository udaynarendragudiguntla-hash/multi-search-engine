
let form=document.querySelector("#searchform");
form.addEventListener("submit",function(e){
    e.preventDefault();
    let engine=document.querySelector("#engine").value;
let query=document.querySelector("#query").value;
let url="";
if(engine==='google')
{
    url="https://www.google.com/search?q="+query;
    console.log('google');
}
else if(engine==='amazon')
{
    url="https://www.amazon.in/s?k="+query;
}
else if(engine==='youtube')
{
    url="https://www.youtube.com/results?search_query="+query;
}
window.location.href=url;
});