// var arr = []
// var input1 = prompt("Enter 1st Data for index 0 : ")
// var input2 = prompt("Enter 2nd Data for index 1 :")
// var input3 = prompt("Enter 3rd Data for index 2 :")
// var input4 = prompt("Enter 4th Data for index 3 :")
// var input5 = prompt("Enter 5th Data for index 4 :")


// if(input1){
//     arr.push(input1)
// }
// if(input2){
//     arr.push(input2)
// }
// if(input3){
//     arr.unshift(input3)
// }
// if(input4){
//     arr.unshift(input4)
// }
// if(input5){
//     arr.push(input5)
// }
// console.log(arr)

// // document.write("<h1>List of All Company : " + arr + "</h1>")
// document.write("<select>")
// document.write("<option disabled selected>Select Company</option>")
// if(arr[0]!=undefined){
//     document.write("<option>"+arr[0]+"</option>")
// }
// if(arr[1]!=undefined){
//     document.write("<option>"+arr[1]+"</option>")
// }
// if(arr[2]!=undefined){
//     document.write("<option>"+arr[2]+"</option>")
// }
// if(arr[3]!=undefined){
//     document.write("<option>"+arr[3]+"</option>")
// }
// if(arr[4]!=undefined){
//     document.write("<option>"+arr[4]+"</option>")
// }

// document.write("</select>")




// topic



// index number start 0
// length count start 1

var arr = ["Zebtech", "Smit", "Aptech", "Navtac", "Gc University","Ai","test"];
document.write("old Array :  " + arr);


var userIndex = prompt("Enter Index Number For Update Data (start 0 to "+(arr.length-1)+")  " + arr);
if(isNaN(userIndex)){ //jb user is ma character enter kara 
    alert("Enter Only Number")
}
else if (arr.length < userIndex) {
  alert("Bhai element itna nhi ha ");
} else if (userIndex == "" || userIndex==null) {
  alert("bhai index number enter karnei tei");
} else {
    

    
  var deleteStatus = prompt(
    "Do you want to delete any Element(Enter y for yes)",
  );
  if (deleteStatus == "y" || deleteStatus == "Y") {
    var deleteCount = +prompt("Enter Count Delete Element");
    if (isNaN(deleteCount)) {
      alert("Bhai only Number Enter Karna tya");
    } else {
      arr.splice(userIndex, deleteCount);
      document.write("<br/>New Array :  " + arr);
    }
  } else {
  }
}