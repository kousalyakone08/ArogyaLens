// ArogyaLens interactive educational features
function calculateBMI(){
 const age=Number(document.getElementById("age")?.value),h=Number(document.getElementById("height")?.value),w=Number(document.getElementById("weight")?.value),out=document.getElementById("bmiResult");
 if(!out)return;
 if(!Number.isFinite(age)||age<18||age>120||!Number.isFinite(h)||h<=0||h>250||!Number.isFinite(w)||w<=0||w>500){out.innerHTML="<p class='notice danger'>Enter valid adult age, height and weight.</p>";return;}
 const bmi=w/((h/100)**2);let category,advice;
 if(bmi<18.5){category="Underweight range";advice="Eat regular balanced meals with protein-rich foods, pulses, whole grains, nuts and dairy if suitable. Seek clinical advice for unexplained weight loss.";}
 else if(bmi<25){category="Healthy range";advice="Maintain balanced meals, regular physical activity, adequate sleep and hydration.";}
 else if(bmi<30){category="Overweight range";advice="Focus on sustainable habits, fibre-rich foods, portion awareness, fewer sugary drinks and activity suited to your ability. A dietitian can help.";}
 else{category="Obesity range";advice="Discuss a personalized sustainable plan and relevant health checks with a healthcare professional. Avoid crash diets.";}
 out.innerHTML=`<div class="result-highlight"><span class="eyebrow">YOUR RESULT</span><strong>${bmi.toFixed(1)}</strong><h3>${category}</h3><p>${advice}</p></div><p class="small">BMI is a screening measure, not a diagnosis. Adult categories are not intended for people under 18.</p>`;
}
const symptomData={
 fever:["General Medicine",["Rest and drink fluids regularly.","Monitor temperature.","Seek advice for persistent or worsening fever."]],
 headache:["General Medicine; Neurology if recurrent",["Rest in a quiet environment and hydrate.","Keep regular meals and sleep.","Seek assessment for severe, recurring or unusual headaches."]],
 cough:["General Medicine; Pulmonology if persistent",["Avoid smoke and dust.","Cover coughs and practice hand hygiene.","Seek care if symptoms persist or worsen."]],
 cold:["General Medicine; ENT if persistent",["Rest and drink fluids.","Practice hand hygiene.","Seek care if symptoms are severe or prolonged."]],
 stomach:["General Medicine; Gastroenterology if needed",["Drink fluids as tolerated.","Avoid foods that worsen discomfort.","Persistent, severe or worsening pain needs assessment."]],
 chest:["Emergency Medicine; Cardiology after urgent assessment",["New, unexplained or severe chest pain may be an emergency.","Call emergency services; do not drive yourself if seriously unwell."],true],
 fatigue:["General Medicine",["Maintain regular sleep, meals and hydration.","Seek assessment if fatigue persists or affects daily life."]],
 vomiting:["General Medicine; Gastroenterology if persistent",["Try small frequent sips of fluid if able.","Watch for dehydration.","Seek care if vomiting continues or you cannot keep fluids down."]],
 breathing:["Emergency Medicine; Pulmonology after urgent assessment",["Sudden or severe breathing difficulty is an emergency.","Call emergency services immediately."],true]
};
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function checkSymptoms(){
 const selected=[...document.querySelectorAll(".symptom-grid input:checked")].map(x=>x.value),out=document.getElementById("symptomResult");if(!out)return;
 if(!selected.length){out.innerHTML="<p class='notice danger'>Select at least one symptom.</p>";return;}
 const urgent=selected.some(s=>symptomData[s]?.[2]),deps=[...new Set(selected.map(s=>symptomData[s][0]))];
 const details=selected.map(s=>`<h3>${escapeHTML(s)}</h3><ul class="advice-list">${symptomData[s][1].map(t=>`<li>${escapeHTML(t)}</li>`).join("")}</ul>`).join("");
 out.innerHTML=`${urgent?"<div class='notice danger'><b>Urgent warning:</b> Selected symptoms may require emergency assessment. Call 112 in India for an emergency.</div>":""}<h2>General guidance</h2><p><b>Departments to consider:</b> ${deps.map(escapeHTML).join(" • ")}</p>${details}<p class="small">This tool does not diagnose or rule out illness. A clinician should assess symptoms and medical history.</p>`;
}
function getReminders(){try{return JSON.parse(localStorage.getItem("arogyaReminders")||"[]");}catch{return[];}}
function addReminder(){
 const name=document.getElementById("medicineName")?.value.trim(),dosage=document.getElementById("dosage")?.value.trim(),time=document.getElementById("reminderTime")?.value;
 if(!name||!dosage||!time){alert("Please complete all reminder fields.");return;}
 const items=getReminders();items.push({id:Date.now(),name,dosage,time});localStorage.setItem("arogyaReminders",JSON.stringify(items));
 document.getElementById("medicineName").value="";document.getElementById("dosage").value="";document.getElementById("reminderTime").value="";displayReminders();
}
function displayReminders(){const list=document.getElementById("reminderList");if(!list)return;const items=getReminders().sort((a,b)=>a.time.localeCompare(b.time));list.innerHTML=items.length?items.map(x=>`<article class="reminder-item"><div><b>${escapeHTML(x.name)}</b><p>${escapeHTML(x.dosage)} • ${escapeHTML(x.time)}</p></div><button class="danger-button" onclick="deleteReminder(${Number(x.id)})">Delete</button></article>`).join(""):"<p class='muted'>No reminders saved yet.</p>";}
function deleteReminder(id){localStorage.setItem("arogyaReminders",JSON.stringify(getReminders().filter(x=>x.id!==id)));displayReminders();}
function saveProfile(){const p={age:document.getElementById("profileAge")?.value||"",bloodGroup:document.getElementById("bloodGroup")?.value||"",emergencyContact:document.getElementById("emergencyContact")?.value||""};localStorage.setItem("arogyaProfile",JSON.stringify(p));document.getElementById("profileMessage").textContent="Profile notes saved on this device.";}
function loadProfile(){const p=JSON.parse(localStorage.getItem("arogyaProfile")||"{}");if(document.getElementById("profileAge"))document.getElementById("profileAge").value=p.age||"";if(document.getElementById("bloodGroup"))document.getElementById("bloodGroup").value=p.bloodGroup||"";if(document.getElementById("emergencyContact"))document.getElementById("emergencyContact").value=p.emergencyContact||"";}
let recognition=null;
function speak(text,lang){if(!("speechSynthesis"in window)){alert("Speech output is unsupported.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;speechSynthesis.speak(u);}
function startVoiceAssistant(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){alert("Speech recognition is unavailable in this browser. Try a compatible browser and allow microphone access.");return;}
 const lang=document.getElementById("language").value;recognition=new SR();recognition.lang=lang;recognition.continuous=false;recognition.interimResults=false;
 recognition.onresult=e=>{const text=e.results[0][0].transcript;document.getElementById("recognizedText").textContent=text;processVoiceCommand(text,lang);};
 recognition.onerror=()=>document.getElementById("assistantResponse").textContent="I could not recognize that. Please try again.";recognition.start();
}
function stopVoiceAssistant(){if(recognition)recognition.stop();if("speechSynthesis"in window)speechSynthesis.cancel();}
function processVoiceCommand(text,lang){
 const input=text.toLowerCase();let response;
 if(lang==="te-IN")response=(input.includes("బిఎంఐ")||input.includes("బి ఎం ఐ"))?"మీ BMI తెలుసుకోవడానికి BMI కాలిక్యులేటర్ పేజీని తెరవండి.":"నమస్కారం! ArogyaLens కు స్వాగతం. నేను సాధారణ ఆరోగ్య సమాచారాన్ని మాత్రమే అందిస్తాను.";
 else if(lang==="hi-IN")response=input.includes("बीएमआई")?"अपना बीएमआई जानने के लिए बीएमआई कैलकुलेटर पेज खोलें।":"नमस्ते! ArogyaLens में आपका स्वागत है। मैं सामान्य स्वास्थ्य जानकारी दे सकता हूँ।";
 else response=input.includes("bmi")?"Open the BMI calculator from the dashboard to calculate your adult BMI.":"Hello! Welcome to ArogyaLens. I can provide general wellness information. Consult a healthcare professional for medical advice.";
 document.getElementById("assistantResponse").textContent=response;speak(response,lang);
}
document.addEventListener("DOMContentLoaded",()=>{displayReminders();loadProfile();});
