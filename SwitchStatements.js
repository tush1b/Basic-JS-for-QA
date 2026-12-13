let  statusCode =2000;
switch(statusCode){
    case 200 :
        console.log("Success");
        break;
    
    case 404 :
        console.log("Not Found");
        break;
        
    case 500 :
        console.log("server error");
        break;
        
    default :
    console.log("Unexpected status code received");    
}