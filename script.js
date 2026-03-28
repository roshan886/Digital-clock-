let clock=()=>{
let time=new Date()
let hours=time.getHours()
let minutes=time.getMinutes()
let second=time.getSeconds()
let session="AM"
if(hours>12){
    session="PM"
}
else{
    session="AM"
}
if(hours>12){
    hours=hours-12;
}
hours=hours<10?"0"+hours:hours
minutes=minutes<10?"0"+minutes:minutes
second=second<10?"0"+second:second

let totaltime=hours+':'+minutes+":"+second+session;
document.getElementById("time").innerText=totaltime;

}
setInterval(clock,1000)