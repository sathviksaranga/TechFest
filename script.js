let eventDate=new Date("2026-06-15T09:00:00").getTime();

function updateDateTime(){
let box=document.getElementById("dateTime");
if(box){
let now=new Date();
box.innerHTML=now.toLocaleString();
}
}

function updateCountdown(){
let box=document.getElementById("countdown");
if(box){
let now=new Date().getTime();
let diff=eventDate-now;

if(diff<=0){
box.innerHTML="TechNova 2026 has started!";
return;
}

let days=Math.floor(diff/(1000*60*60*24));
let hours=Math.floor((diff/(1000*60*60))%24);
let minutes=Math.floor((diff/(1000*60))%60);
let seconds=Math.floor((diff/1000)%60);

box.innerHTML="Countdown: "+days+"d "+hours+"h "+minutes+"m "+seconds+"s";
}
}

function scrollToEvents(){
let sec=document.getElementById("events");
if(sec){
sec.scrollIntoView({behavior:"smooth"});
}
}

updateDateTime();
updateCountdown();

setInterval(function(){
updateDateTime();
updateCountdown();
},1000);

let events=[
{id:"E101",name:"Hackathon",category:"Coding",date:"2026-06-15",time:"09:00 AM",venue:"Lab Block A",fee:"₹200",status:"Open"},
{id:"E102",name:"Robo Race",category:"Robotics",date:"2026-06-15",time:"11:00 AM",venue:"Mechanical Arena",fee:"₹300",status:"Open"},
{id:"E103",name:"Tech Quiz",category:"Quiz",date:"2026-06-16",time:"10:00 AM",venue:"Seminar Hall",fee:"₹100",status:"Open"},
{id:"E104",name:"Web Design Challenge",category:"Web Development",date:"2026-06-16",time:"02:00 PM",venue:"Computer Lab 2",fee:"₹150",status:"Closed"},
{id:"E105",name:"AI Project Expo",category:"AI",date:"2026-06-17",time:"09:30 AM",venue:"Innovation Hall",fee:"₹250",status:"Open"}
];

function displayEvents(){
let table=document.getElementById("eventTable");
if(!table){return}

table.innerHTML=`
<tr>
<th>Event ID</th>
<th>Name</th>
<th>Category</th>
<th>Date</th>
<th>Time</th>
<th>Venue</th>
<th>Fee</th>
<th>Status</th>
</tr>`;

for(let i=0;i<events.length;i++){
table.innerHTML+=`
<tr>
<td>${events[i].id}</td>
<td>${events[i].name}</td>
<td>${events[i].category}</td>
<td>${events[i].date}</td>
<td>${events[i].time}</td>
<td>${events[i].venue}</td>
<td>${events[i].fee}</td>
<td class="${events[i].status=="Open"?"status-open":"status-closed"}">${events[i].status}</td>
</tr>`;
}
}

function loadEventOptions(){
let select=document.getElementById("eventSelect");
if(!select){return}

select.innerHTML='<option value="">Select Event</option>';

for(let i=0;i<events.length;i++){
select.innerHTML+=`<option value="${events[i].id}">${events[i].id} - ${events[i].name} (${events[i].status})</option>`;
}
}

let eventSelect=document.getElementById("eventSelect");

if(eventSelect){
eventSelect.addEventListener("change",function(){
let id=document.getElementById("eventSelect").value;

let selected=events.find(function(e){
return e.id==id;
});

if(selected && selected.status=="Closed"){
document.getElementById("eventWarning").innerHTML="This event is closed. You cannot register.";
}
else{
document.getElementById("eventWarning").innerHTML="";
}
});
}

let form=document.getElementById("registrationForm");

if(form){
form.addEventListener("submit",function(e){
e.preventDefault();

let studentName=document.getElementById("studentName").value.trim();
let regNo=document.getElementById("regNo").value.trim();
let email=document.getElementById("email").value.trim();
let phone=document.getElementById("phone").value.trim();
let department=document.getElementById("department").value;
let eventId=document.getElementById("eventSelect").value;
let teamName=document.getElementById("teamName").value.trim();
let teamSize=document.getElementById("teamSize").value;

if(studentName==""){
alert("Student name is required");
return;
}

if(department==""){
alert("Please select department");
return;
}

let regPattern=new RegExp("^BL\\.SC\\.U4"+department+"[0-9]{5}$");

if(regNo==""){
alert("Registration number is required");
return;
}

if(!regPattern.test(regNo)){
alert("Registration number must be like BL.SC.U4"+department+"25039");
return;
}

if(email==""){
alert("Email is required");
return;
}

if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
alert("Enter a valid email address");
return;
}

if(!/^[0-9]{10}$/.test(phone)){
alert("Phone number must contain exactly 10 digits");
return;
}

let selected=events.find(function(ev){
return ev.id==eventId;
});

if(!selected){
alert("Please select an event");
return;
}

if(selected.status=="Closed"){
alert("This event is closed");
return;
}

if(teamName==""){
alert("Team name is required");
return;
}

if(teamSize<2 || teamSize>4){
alert("Team size must be between 2 and 4");
return;
}

let registrations=JSON.parse(localStorage.getItem("registrations"))||[];

let sameRegDifferentName=registrations.find(function(r){
return r.regNo==regNo && r.studentName.toLowerCase()!=studentName.toLowerCase();
});

if(sameRegDifferentName){
alert("This registration number is already used with another name");
return;
}

let duplicate=registrations.find(function(r){
return r.regNo==regNo && r.eventName==selected.name;
});

if(duplicate){
alert("Duplicate registration is not allowed");
return;
}

let participant={
studentName:studentName,
regNo:regNo,
email:email,
phone:phone,
department:department,
eventId:eventId,
eventName:selected.name,
teamName:teamName,
teamSize:teamSize
};

registrations.push(participant);
localStorage.setItem("registrations",JSON.stringify(registrations));

document.getElementById("successMsg").innerHTML="Registration successful for "+selected.name;
document.getElementById("registrationForm").reset();
document.getElementById("eventWarning").innerHTML="";

displayParticipants();
});
}

function displayParticipants(){
let table=document.getElementById("participantTable");
if(!table){return}

let registrations=JSON.parse(localStorage.getItem("registrations"))||[];

table.innerHTML=`
<tr>
<th>Reg No</th>
<th>Student Name</th>
<th>Event</th>
<th>Team Name</th>
<th>Team Size</th>
<th>Phone</th>
</tr>`;

for(let i=0;i<registrations.length;i++){
table.innerHTML+=`
<tr>
<td>${registrations[i].regNo}</td>
<td>${registrations[i].studentName}</td>
<td>${registrations[i].eventName}</td>
<td>${registrations[i].teamName}</td>
<td>${registrations[i].teamSize}</td>
<td>${registrations[i].phone}</td>
</tr>`;
}

let count=document.getElementById("totalCount");
if(count){
count.innerHTML=registrations.length;
}
}

let feedbackForm=document.getElementById("feedbackForm");

if(feedbackForm){
feedbackForm.addEventListener("submit",function(e){
e.preventDefault();

let name=document.getElementById("fbName").value.trim();
let regNo=document.getElementById("fbRegNo").value.trim();
let eventName=document.getElementById("fbEvent").value;
let rating=document.getElementById("fbRating").value;
let comments=document.getElementById("fbComments").value.trim();

if(name==""){
alert("Student name is required");
return;
}

let fbRegPattern=/^BL\.SC\.U4(CSE|ECE|EEE|MECH|CIVIL)[0-9]{5}$/;

if(regNo==""){
alert("Register number is required");
return;
}

if(!fbRegPattern.test(regNo)){
alert("Register number must be like BL.SC.U4CSE25039");
return;
}

if(eventName==""){
alert("Please select an event");
return;
}

if(rating==""){
alert("Please select a rating");
return;
}

if(comments==""){
alert("Comments are required");
return;
}

if(comments.length<20){
alert("Comments must contain at least 20 characters");
return;
}

let feedbacks=JSON.parse(localStorage.getItem("feedbacks"))||[];

let obj={
name:name,
regNo:regNo,
eventName:eventName,
rating:Number(rating),
comments:comments
};

feedbacks.push(obj);
localStorage.setItem("feedbacks",JSON.stringify(feedbacks));

document.getElementById("feedbackMsg").innerHTML="Feedback submitted successfully";

feedbackForm.reset();
displayFeedback();
});
}

function displayFeedback(){
let box=document.getElementById("feedbackSummary");
let avg=document.getElementById("averageRating");

if(!box || !avg){
return;
}

let feedbacks=JSON.parse(localStorage.getItem("feedbacks"))||[];

if(feedbacks.length==0){
box.innerHTML="<p>No feedback submitted yet.</p>";
avg.innerHTML="0";
return;
}

box.innerHTML="";
let total=0;

for(let i=0;i<feedbacks.length;i++){
total+=feedbacks[i].rating;

box.innerHTML+=`
<div class="feedback-card">
<h3>${feedbacks[i].eventName}</h3>
<p><b>Name:</b> ${feedbacks[i].name}</p>
<p><b>Register Number:</b> ${feedbacks[i].regNo}</p>
<p><b>Rating:</b> <span class="rating-star">${feedbacks[i].rating} / 5</span></p>
<p><b>Comments:</b> ${feedbacks[i].comments}</p>
</div>`;
}

let average=total/feedbacks.length;
avg.innerHTML=average.toFixed(1);
}

displayEvents();
loadEventOptions();
displayParticipants();
displayFeedback();