function converValue() {
  var dollar = document.getElementById("dollar").value;
  var result = document.getElementById("result");

  if (dollar == "") {
    result.innerHTML= "Enter Data " ;
  } else if (isNaN(dollar)) {
    result.innerHTML= "Enter Number Not Text";
  } else if (dollar < 0) {
    result.innerHTML= "Enter Possitive Number";
  } else if (dollar == 0) {
    result.innerHTML = "";
  } else {
    result.innerHTML = dollar * 54 + " " + "L.E";
  }
  return false ;
}


