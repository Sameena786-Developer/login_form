const form=document.getElementById("myform");
const msg=document.getElementById("sub");
form.addEventListener("submit",function(e){
    e.preventDefault();
    let formData=new FormData(form);

    fetch(form.action,{
        method:"POST",
        body:formData,
        headers:{
            'Accept':'application/json'
        }
    })
    .then(response=>{
        if(response.ok){
            msg.style.display="block";
            form.reset();
        }else{
            alert("somthing went wrong!!");
        }
    })
    .catch(error=>{
      alert("Error submitting form");
    });
    
});