//  <!-- option 2 for click event handler -->
function makeYellow(){
            document.body.style.background = 'yellow';
        }


   
    //  option 3 : get element by ID   and set on click

    const btnBlue = document.getElementById('btn-blue');
        // console.log(btnBlue);
        btnBlue.onclick = function makeBlue(){
            document.body.style.backgroundColor = 'blue';
        }

        // option : 3 different version 

        
         const btnPurple = document.getElementById('btn-purple');
        // console.log( btnPurple)
        btnPurple.onclick = makePurple ;
        function makePurple(){
            document.body.style.backgroundColor = 'purple' ;
        }