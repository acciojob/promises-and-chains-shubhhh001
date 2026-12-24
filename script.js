
function validateForm(event) {
    event.preventDefault();

    let age = document.getElementById("age").value;
    let name = document.getElementById("name").value;

    if (age === "" || name === "") {
        alert("Please enter valid details.");
        return;
    }

    return new Promise((resolve, reject) => {

        if (age >= 18) {
            setTimeout(() => {
                resolve("Welcome, " + name + ". You can vote.");
            }, 4000);
        }
        else {
            setTimeout(() => {
                reject("Oh sorry "+ name +". You arent old enough.");
            }, 4000);
        }

    });
}

document.querySelector("form").addEventListener("submit", function(event) {

    validateForm(event)
        .then((data) => {
            alert(data);
        })
        .catch((err) => {
            alert(err);
        });

});
