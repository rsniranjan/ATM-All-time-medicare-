/*=========================================================
 ATM MEDICARE
 VERSION 5.0
 SCRIPT.JS
=========================================================*/

"use strict";

/*=========================================================
 APPLICATION DATA
=========================================================*/

const App={

currentStep:1,

phoneNumber:"",

language:"English",

paymentMethod:"",

prescriptionFile:null,

verificationComplete:false,

dispensingComplete:false

};

/*=========================================================
 STEP ELEMENTS
=========================================================*/

const steps=[

document.getElementById("step1"),
document.getElementById("step2"),
document.getElementById("step3"),
document.getElementById("step4"),
document.getElementById("step5"),
document.getElementById("step6"),
document.getElementById("step7"),
document.getElementById("step8")

];

const progressBar=

document.getElementById("progressBar");

/*=========================================================
 BOOTSTRAP MODALS
=========================================================*/

const languageModal=

new bootstrap.Modal(

document.getElementById("languageModal")

);

const helpModal=

new bootstrap.Modal(

document.getElementById("helpModal")

);

/*=========================================================
 PAGE NAVIGATION
=========================================================*/

function showStep(step){

steps.forEach(page=>{

page.classList.add("d-none");

});

steps[step-1].classList.remove("d-none");

App.currentStep=step;

updateProgress();

window.scrollTo({

top:0,

behavior:"smooth"

});

}

/*=========================================================
 PROGRESS BAR
=========================================================*/

function updateProgress(){

const percentage=

(App.currentStep/8)*100;

progressBar.style.width=

percentage+"%";

progressBar.innerHTML=

`Step ${App.currentStep} of 8`;

}

/*=========================================================
 LOADING SCREEN
=========================================================*/

const loadingScreen=

document.getElementById("loadingScreen");

function showLoading(){

loadingScreen.classList.remove("d-none");

}

function hideLoading(){

loadingScreen.classList.add("d-none");

}

/*=========================================================
 TOAST MESSAGE
=========================================================*/

function showToast(message,type="primary"){

const toast=document.createElement("div");

toast.className=

`alert alert-${type}
position-fixed`;

toast.style.top="20px";

toast.style.right="20px";

toast.style.zIndex="99999";

toast.style.minWidth="280px";

toast.style.fontWeight="600";

toast.style.borderRadius="15px";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.style.opacity="0";

toast.style.transition=".5s";

},2500);

setTimeout(()=>{

toast.remove();

},3000);

}

/*=========================================================
 START BUTTON
=========================================================*/

document

.getElementById("startBtn")

.addEventListener("click",()=>{

showStep(2);

});

/*=========================================================
 BACK BUTTONS
=========================================================*/

document

.getElementById("backToHome")

.addEventListener("click",()=>{

showStep(1);

});

document

.getElementById("backToPhone")

.addEventListener("click",()=>{

showStep(2);

});

document

.getElementById("backToPrescription")

.addEventListener("click",()=>{

showStep(3);

});

document

.getElementById("backToVerification")

.addEventListener("click",()=>{

showStep(4);

});

document

.getElementById("backToSummary")

.addEventListener("click",()=>{

showStep(5);

});

document

.getElementById("backToPayment")

.addEventListener("click",()=>{

showStep(6);

});

/*=========================================================
 MODAL BUTTONS
=========================================================*/

document

.getElementById("languageBtn")

.addEventListener("click",()=>{

languageModal.show();

});

document

.getElementById("helpBtn")

.addEventListener("click",()=>{

helpModal.show();

});

/*=========================================================
 INITIALIZE
=========================================================*/

showStep(1);

console.log(

"ATM Medicare Version 5.0 Loaded"

);

/*=========================================================
 STEP 2
 PHONE NUMBER
=========================================================*/

const phoneInput =
document.getElementById("phoneNumber");

const keypadButtons =
document.querySelectorAll(".key-btn");

const clearButton =
document.querySelector(".clear-btn");

const deleteButton =
document.querySelector(".delete-btn");

const continuePrescription =
document.getElementById("continuePrescription");

/*=========================================================
 NUMBER KEYPAD
=========================================================*/

keypadButtons.forEach(button=>{

button.addEventListener("click",()=>{

if(phoneInput.value.length>=10){

showToast(
"Maximum 10 digits allowed",
"warning"
);

return;

}

phoneInput.value+=button.innerText;

});

});

/*=========================================================
 CLEAR BUTTON
=========================================================*/

clearButton.addEventListener("click",()=>{

phoneInput.value="";

});

/*=========================================================
 DELETE BUTTON
=========================================================*/

deleteButton.addEventListener("click",()=>{

phoneInput.value=

phoneInput.value.slice(0,-1);

});

/*=========================================================
 VALIDATE PHONE
=========================================================*/

continuePrescription.addEventListener("click",()=>{

const phone=

phoneInput.value.trim();

if(phone.length!==10){

showToast(

"Enter a valid 10-digit mobile number",

"danger"

);

return;

}

App.phoneNumber=phone;

localStorage.setItem(

"atmPhone",

phone

);

showToast(

"Mobile Number Verified",

"success"

);

showStep(3);

});

/*=========================================================
 RESTORE SAVED NUMBER
=========================================================*/

const savedPhone=

localStorage.getItem("atmPhone");

if(savedPhone){

phoneInput.value=savedPhone;

App.phoneNumber=savedPhone;

}

/*=========================================================
 LANGUAGE BUTTONS
=========================================================*/

const languageButtons={

English:
document.getElementById("englishBtn"),

Kannada:
document.getElementById("kannadaBtn"),

Hindi:
document.getElementById("hindiBtn"),

Tamil:
document.getElementById("tamilBtn")

};

Object.keys(languageButtons)

.forEach(language=>{

languageButtons[language]

.addEventListener("click",()=>{

App.language=language;

localStorage.setItem(

"atmLanguage",

language

);

showToast(

"Language changed to "+language,

"success"

);

languageModal.hide();

});

});

/*=========================================================
 RESTORE LANGUAGE
=========================================================*/

const savedLanguage=

localStorage.getItem("atmLanguage");

if(savedLanguage){

App.language=savedLanguage;

}

/*=========================================================
 VOICE BUTTON
=========================================================*/

const voiceButton=

document.getElementById("voiceBtn");

voiceButton.addEventListener("click",()=>{

if(!("speechSynthesis" in window)){

showToast(

"Voice is not supported on this browser",

"warning"

);

return;

}

const speech=

new SpeechSynthesisUtterance(

"Welcome to ATM Medicare. Please enter your ten digit mobile number to continue."

);

speech.rate=1;

speech.pitch=1;

speech.volume=1;

window.speechSynthesis.cancel();

window.speechSynthesis.speak(speech);

});

/*=========================================================
 PHONE MODULE READY
=========================================================*/

console.log(

"Phone Module Ready"

);

/*=========================================================
 STEP 3
 PRESCRIPTION UPLOAD
=========================================================*/

const uploadArea =
document.getElementById("uploadArea");

const uploadBtn =
document.getElementById("uploadBtn");

const prescriptionFile =
document.getElementById("prescriptionFile");

const scanBtn =
document.getElementById("scanBtn");

const filePreview =
document.getElementById("filePreview");

const fileName =
document.getElementById("fileName");

/*=========================================================
 OPEN FILE PICKER
=========================================================*/

uploadBtn.addEventListener("click",()=>{

prescriptionFile.click();

});

/*=========================================================
 FILE SELECTED
=========================================================*/

prescriptionFile.addEventListener("change",(event)=>{

const file=event.target.files[0];

if(!file){

return;

}

App.prescriptionFile=file;

filePreview.classList.remove("d-none");

fileName.innerHTML=file.name;

showToast(

"Prescription Uploaded Successfully",

"success"

);

});

/*=========================================================
 DRAG & DROP
=========================================================*/

uploadArea.addEventListener("dragover",(event)=>{

event.preventDefault();

uploadArea.style.background="#dbeafe";

});

uploadArea.addEventListener("dragleave",()=>{

uploadArea.style.background="";

});

uploadArea.addEventListener("drop",(event)=>{

event.preventDefault();

uploadArea.style.background="";

const file=event.dataTransfer.files[0];

if(!file){

return;

}

prescriptionFile.files=event.dataTransfer.files;

App.prescriptionFile=file;

filePreview.classList.remove("d-none");

fileName.innerHTML=file.name;

showToast(

"Prescription Uploaded",

"success"

);

});

/*=========================================================
 SCAN BUTTON
=========================================================*/

scanBtn.addEventListener("click",()=>{

showToast(

"Camera scanning will be available in the final hardware version.",

"info"

);

});

/*=========================================================
 CONTINUE
=========================================================*/

document

.getElementById("continueVerification")

.addEventListener("click",()=>{

if(App.prescriptionFile==null){

showToast(

"Please upload a prescription first.",

"danger"

);

return;

}

showStep(4);

startVerification();

});

/*=========================================================
 AI VERIFICATION
=========================================================*/

const verificationBar=

document.getElementById("verificationProgress");

const verificationStatus=

document.getElementById("verificationStatus");

const verificationMessages=[

"Checking Doctor Registration...",

"Reading Prescription...",

"Validating Medicines...",

"Checking Stock Availability...",

"Checking Expiry Dates...",

"Performing Safety Analysis...",

"Verification Completed"

];

let verificationFinished=false;

function startVerification(){

verificationFinished=false;

verificationBar.style.width="0%";

verificationBar.innerHTML="0%";

let progress=0;

let messageIndex=0;

const timer=setInterval(()=>{

progress+=2;

verificationBar.style.width=progress+"%";

verificationBar.innerHTML=progress+"%";

if(progress%15===0 &&

messageIndex<verificationMessages.length){

verificationStatus.innerHTML=

verificationMessages[messageIndex];

showToast(

verificationMessages[messageIndex],

"primary"

);

messageIndex++;

}

if(progress>=100){

clearInterval(timer);

verificationFinished=true;

App.verificationComplete=true;

verificationStatus.innerHTML=

"Prescription Verified Successfully";

showToast(

"Verification Completed",

"success"

);

}

},100);

}

/*=========================================================
 SUMMARY BUTTON
=========================================================*/

document

.getElementById("continueSummary")

.addEventListener("click",()=>{

if(!verificationFinished){

showToast(

"Please wait until verification is completed.",

"warning"

);

return;

}

showStep(5);

});

/*=========================================================
 MODULE READY
=========================================================*/

console.log(

"Prescription & Verification Module Ready"

);

/*=========================================================
 STEP 5
 MEDICINE SUMMARY
=========================================================*/

const medicineTable =
document.getElementById("medicineTable");

const continuePayment =
document.getElementById("continuePayment");

/*=========================================================
 GO TO PAYMENT
=========================================================*/

continuePayment.addEventListener("click",()=>{

showStep(6);

});

/*=========================================================
 STEP 6
 PAYMENT
=========================================================*/

const paymentButtons=[

document.getElementById("upiBtn"),
document.getElementById("cardBtn"),
document.getElementById("cashBtn"),
document.getElementById("bankBtn")

];

const paymentNames=[

"UPI",
"Card",
"Cash",
"Net Banking"

];

const paymentStatus=

document.getElementById("paymentStatus");

/*=========================================================
 PAYMENT SELECTION
=========================================================*/

paymentButtons.forEach((button,index)=>{

button.addEventListener("click",()=>{

paymentButtons.forEach(btn=>{

btn.classList.remove("active");

});

button.classList.add("active");

App.paymentMethod=

paymentNames[index];

paymentStatus.className=

"alert alert-success text-center mt-4";

paymentStatus.innerHTML=

"Selected Payment : <strong>"+

App.paymentMethod+

"</strong>";

showToast(

App.paymentMethod+

" Selected",

"success"

);

});

});

/*=========================================================
 COMPLETE PAYMENT
=========================================================*/

document

.getElementById("continueDispensing")

.addEventListener("click",()=>{

if(App.paymentMethod===""){

showToast(

"Please select a payment method.",

"warning"

);

return;

}

showLoading();

paymentStatus.className=

"alert alert-info text-center mt-4";

paymentStatus.innerHTML=

"Processing Payment...";

setTimeout(()=>{

hideLoading();

paymentStatus.className=

"alert alert-success text-center mt-4";

paymentStatus.innerHTML=

"Payment Successful";

showToast(

"Payment Completed Successfully",

"success"

);

showStep(7);

startDispensing();

},3000);

});

/*=========================================================
 UPDATE RECEIPT
=========================================================*/

function updateReceipt(){

const receiptPhone=

document.getElementById("receiptPhone");

const receiptPayment=

document.getElementById("receiptPayment");

receiptPhone.innerHTML=

"+91 "+App.phoneNumber;

receiptPayment.innerHTML=

App.paymentMethod;

}

/*=========================================================
 PAYMENT MODULE READY
=========================================================*/

console.log(

"Payment Module Ready"

);

/*=========================================================
 STEP 7
 ROBOTIC DISPENSING
=========================================================*/

const dispenseProgress =
document.getElementById("dispenseProgress");

const dispenseMessage =
document.getElementById("dispenseMessage");

const dispensingMessages=[

"Initializing Robot...",

"Locating Medicines...",

"Picking Medicines...",

"Checking Medicines...",

"Packing Medicines...",

"Printing Receipt...",

"Preparing Collection Tray...",

"Dispensing Complete"

];

function startDispensing(){

App.dispensingComplete=false;

dispenseProgress.style.width="0%";
dispenseProgress.innerHTML="0%";

let progress=0;
let index=0;

const timer=setInterval(()=>{

progress+=2;

dispenseProgress.style.width=progress+"%";
dispenseProgress.innerHTML=progress+"%";

if(progress%14===0 && index<dispensingMessages.length){

dispenseMessage.innerHTML=
dispensingMessages[index];

showToast(
dispensingMessages[index],
"primary"
);

index++;

}

if(progress>=100){

clearInterval(timer);

App.dispensingComplete=true;

dispenseMessage.innerHTML=
"Medicines Ready For Collection";

showToast(
"Dispensing Completed Successfully",
"success"
);

updateReceipt();

setTimeout(()=>{

showStep(8);

},1500);

}

},100);

}

/*=========================================================
 SUCCESS PAGE
=========================================================*/

document
.getElementById("downloadReceipt")
.addEventListener("click",downloadReceipt);

function downloadReceipt(){

const receipt=`
ATM MEDICARE
=============================

Transaction ID : ATM20260001

Phone Number   : +91 ${App.phoneNumber}

Payment Method : ${App.paymentMethod}

Medicines

1. Paracetamol

2. Amoxicillin

3. Vitamin C

Total Amount : ₹484

Status : SUCCESS

Thank you for using ATM Medicare
`;

const blob=new Blob(
[receipt],
{
type:"text/plain"
});

const url=URL.createObjectURL(blob);

const link=document.createElement("a");

link.href=url;

link.download="ATM_Medicare_Receipt.txt";

document.body.appendChild(link);

link.click();

document.body.removeChild(link);

URL.revokeObjectURL(url);

showToast(
"Receipt Downloaded",
"success"
);

}

/*=========================================================
 PRINT RECEIPT
=========================================================*/

document
.getElementById("printReceipt")
.addEventListener("click",()=>{

window.print();

});

/*=========================================================
 NEW TRANSACTION
=========================================================*/

document
.getElementById("newTransaction")
.addEventListener("click",resetApplication);

function resetApplication(){

App.currentStep=1;
App.phoneNumber="";
App.paymentMethod="";
App.language="English";
App.prescriptionFile=null;
App.verificationComplete=false;
App.dispensingComplete=false;

phoneInput.value="";

prescriptionFile.value="";

filePreview.classList.add("d-none");

paymentButtons.forEach(button=>{

button.classList.remove("active");

});

paymentStatus.className=
"alert alert-info text-center mt-4";

paymentStatus.innerHTML=
"Please select a payment method.";

verificationBar.style.width="0%";
verificationBar.innerHTML="0%";

verificationStatus.innerHTML=
"Waiting to Start Verification...";

dispenseProgress.style.width="0%";
dispenseProgress.innerHTML="0%";

dispenseMessage.innerHTML=
"Initializing robotic dispensing system...";

showStep(1);

showToast(
"Ready for New Transaction",
"success"
);

}

/*=========================================================
 KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener("keydown",(event)=>{

if(event.key==="Escape"){

languageModal.hide();

helpModal.hide();

}

if(event.key==="F1"){

event.preventDefault();

helpModal.show();

}

});

/*=========================================================
 SAVE SETTINGS
=========================================================*/

window.addEventListener("beforeunload",()=>{

localStorage.setItem(
"atmPhone",
App.phoneNumber
);

localStorage.setItem(
"atmLanguage",
App.language
);

});

/*=========================================================
 APPLICATION READY
=========================================================*/

console.group("ATM Medicare");

console.log("Navigation Ready");
console.log("Phone Module Ready");
console.log("Upload Module Ready");
console.log("Verification Ready");
console.log("Summary Ready");
console.log("Payment Ready");
console.log("Dispensing Ready");
console.log("Receipt Ready");

console.groupEnd();

showToast(
"ATM Medicare Version 5.0 Loaded",
"success"
);