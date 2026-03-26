//Here, we declare variables
function printSummary() {
  let name = document.getElementById("pname").value;
  let id = document.getElementById("pid").value;
  let service = document.getElementById("service").value;
  let sessions = parseInt(document.getElementById("sessions").value);
  let custType = document.getElementById("ctype").value;

  //Here, we calculate the price depending on what service the patient chose
  let price = 0;
  switch(service) {
    case "Dental Check-up (PHP 850)": 
    price = 850; 
    break;
    case "Eye Check-up (PHP 900)": 
    price = 900; 
    break;
    case "Physical Exam (PHP 800)": 
    price = 800; 
    break;
  }
  
  //Here, we calculate the subtotal, discount, and total
  let subtotal = price * sessions;
  let discount;
    if (custType === "PWD/Senior") {
        discount = subtotal * 0.15;
    }
    else {
        discount = 0;
    }
  let total = subtotal - discount;

  //Here, this gets displayed in the id summary
  document.getElementById("summary").innerHTML =
    "Name: " + name + "<br>" + "Grade and Section: " + id + "<br>" + "Order: " + service + "<br>" + "Quantity: " + sessions + "<br>" + "Subtotal: PHP " + subtotal + "<br>" + "Discount: PHP " + discount + "<br>" + "Total: PHP " + total + "<br>" + "<br>" + "Thank you for booking with us!";

  return false; 
}