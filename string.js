function combineNames() 
{
    var firstName = document.getElementById("firstname").value;
    var lastName = document.getElementById("lastname").value;
    document.getElementById("fullNameDisplay").innerText = firstName + " " + lastName;
}
