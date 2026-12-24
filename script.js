function validateForm(){
	let age=document.getElementById("age").value;
	let name=document.getElementById("name").value;
	if(age==="" || name===""){
		alert("Please enter valid details.");
		return false;
	}
	else{
		return new Promise((resolve,reject)=>{
			if(age>=18){
				setTimeout(()=>{
					resolve("Welcome,.You can vote.");
				},4000);

			}
			else if(age<18){
				setTimeout(()=>{
					reject("Oh sorry. You arent old enough.");
				},4000);
			}
		});
	}
}

validateForm()
.then((data)=>{
	alert(data);
}).catch((err)=>{
	alert(err);
})

