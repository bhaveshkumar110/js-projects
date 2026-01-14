let todo=[];

let req=prompt("please enter your request:");
 
while(true){
     if(req=="quit"){
        console.log("quiting the game");
        break;
     }

     if(req=="list"){
        console.log("  .......................    ");
        for(let i=0; i<todo.length; i++){
            console.log(i,todo[i]);
        }
        console.log("  .......................    ");
     }

     else if(req=="add"){
        let task = prompt("please enter your task to add in the list :");
        todo.push(task);
        console.log("task is added");

     }

         else if(req=="delete"){
            let idx = prompt("please enter your task idx to delete in the list :");
            todo.splice(idx, 1);
            console.log("it is deleted");
         }

         else{
            console.log("worng task");
         }

          req=prompt("please enter your request:");


     
}