// in this file i will be learning about the condtional statements that are present in the 
// scirpt language

let temp = 32;
 
if (temp>30){
    console.log("it is hotter today");
}
else{
    console.log(" it is cooler today ");
}

// ✏️ Your Turn — Mini Challenge 3
// Create a Simple Grade Checker:
// Create a variable score and set it to any number between 0 and 100
// Write an if/else if/else chain that:
// If score is 90 or above → log "A - Excellent!"
// If score is 80-89 → log "B - Good job!"
// If score is 70-79 → log "C - Not bad!"
// If score is 60-69 → log "D - Needs improvement"
// Below 60 → log "F - Study harder!"
// this is the question given which neads to be answered 

const marks =67;

if(marks >= 90){
    console.log("Exelent");
}
else if ( marks >= 80){
    console.log("good job");
}
else if(marks >= 70){
    console.log(" not bad!");
}
else if (marks >= 60){
    console.log("study harder");
}
else {
    console.log("Sorry!, you have fialed your exam");
}