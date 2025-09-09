//declaration
let myData=document.getElementById("contctform");
myData.addEventListener("submit",(action)=>{
    action.preventDefault();
})

// gettinth the values from feild
    let Firstname = document.getElementById("username").value;
    var Lastname =document.getElementById('userlname').value;
    const useremail = document.getElementById('useremail').value;
    let userphone =document.getElementById("userphonenumber").value;
    let usercomments =document.getElementById('usercomments').value;
 // basic validation


        if(!Lastname || !userphone || !usercomments){
            alert("lastname and phone and feedback feild is important so must fill ");
            return;
        }


         // display the datas\
    console.log("User First Name " + Firstname);
    console.log("User Last Name " +Lastname);
    console.log("User Email " +useremail);
    console.log("User Mobile number " +userphone);
    console.log("User Feed back " +usercomments);


    // reset the form
    myData.reset();


