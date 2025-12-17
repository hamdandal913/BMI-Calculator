function calculate(){
    let weight = document.getElementById("weight").value; 
    let height = document.getElementById("height").value;
    let new_height = height/100;

    if(!weight || !height){
        alert("Please Enter Numbers");
        return;
    }
    if(weight<=0 || height<=0){
        alert("Enter Valid Input");
        return;
    }
    
    let total = weight / (new_height * new_height);
    let result = "";

    if (total < 18.5) {
    result = "You are underweight";
}
else if (total >= 18 && total < 25) {
    result = "You have normal weight";
}
else if (total >= 25 && total < 30) {
    result = "You are overweight";
}
else if (total >= 30 && total < 35) {
    result = "You are obese";
}
else if (total >= 35 && total < 40) {
    result = "You are very obese";
}
else if (total >= 40) {
    result = "You are severely obese";
}

  document.getElementById("result").innerText = result;
}