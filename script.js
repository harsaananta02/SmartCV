/* ============================= */
/* INIT */
/* ============================= */

document.addEventListener("DOMContentLoaded", function(){

const inputs = document.querySelectorAll("input, textarea, select");

inputs.forEach(input=>{
input.addEventListener("input", updateCV);
});

const photo = document.getElementById("photo");

if(photo){
photo.addEventListener("change", updatePhoto);
}

/* render pertama */

updateCV();

});

/* ============================= */
/* GENERATE CV */
/* ============================= */

function generateCV(){
updateCV();
}

/* ============================= */
/* UPDATE CV */
/* ============================= */

function updateCV(){

const name = document.getElementById("name")?.value || "Your Name";
const title = document.getElementById("title")?.value || "";
const email = document.getElementById("email")?.value || "";
const about = document.getElementById("about")?.value || "";

const company = document.getElementById("company")?.value || "";
const position = document.getElementById("position")?.value || "";
const expdesc = document.getElementById("expdesc")?.value || "";

const school = document.getElementById("school")?.value || "";
const degree = document.getElementById("degree")?.value || "";

/* TEXT */

setText("cv-name", name);
setText("cv-title", title);
setText("cv-email", email);
setText("cv-about", about);

setText("cv-position", position);
setText("cv-company", company);
setText("cv-expdesc", expdesc);

/* EDUCATION */

let educationText = "";

if(degree || school){
educationText = degree + (degree && school ? " - " : "") + school;
}

setText("cv-education", educationText);

/* ============================= */
/* SKILLS */
/* ============================= */

let skillsInput = document.getElementById("skills")?.value || "";

let skills = skillsInput
.split(",")
.map(skill => skill.trim())
.filter(skill => skill !== "");

let skillHTML = skills.map(skill => `<li>${skill}</li>`).join("");

const skillBox = document.getElementById("cv-skills");

if(skillBox){
skillBox.innerHTML = skillHTML;
}

}

/* ============================= */
/* HELPER */
/* ============================= */

function setText(id,value){

const el = document.getElementById(id);

if(el){
el.innerText = value;
}

}

/* ============================= */
/* PHOTO PREVIEW */
/* ============================= */

function updatePhoto(){

const photoInput = document.getElementById("photo");

if(photoInput.files && photoInput.files[0]){

const reader = new FileReader();

reader.onload = function(e){

const img = document.getElementById("cv-photo");

if(img){
img.src = e.target.result;
}

};

reader.readAsDataURL(photoInput.files[0]);

}

}

/* ============================= */
/* TEMPLATE SWITCHER */
/* ============================= */

function changeTemplate(){

const template = document.getElementById("template").value;

const cv = document.getElementById("cv-preview");

if(!cv) return;

cv.className = "cv-paper";

if(template){
cv.classList.add(template);
};

}

/* ============================= */
/* AI SUMMARY GENERATOR */
/* ============================= */

function generateSummary(){

const title = document.getElementById("title")?.value || "Profesional";
const skills = document.getElementById("skills")?.value || "";
const company = document.getElementById("company")?.value || "";

let skillList = skills.split(",").slice(0,3).join(", ");

if(skillList === "") skillList = "berbagai teknologi modern";

const summaries = [

`Seorang ${title} yang memiliki pengalaman dalam ${skillList}. Terbiasa bekerja secara profesional, kolaboratif, dan fokus pada kualitas hasil kerja.`,

`${title} dengan keahlian di bidang ${skillList}. Memiliki kemampuan analisis yang baik serta mampu menyelesaikan pekerjaan secara efektif dan efisien.`,

`Profesional di bidang ${title} dengan pengalaman menggunakan ${skillList}. Berkomitmen untuk memberikan kontribusi terbaik dalam setiap proyek.`,

`${title} yang berpengalaman dan terbiasa menangani berbagai tantangan teknis menggunakan ${skillList}. Memiliki semangat belajar dan pengembangan diri.`,

`Individu yang berdedikasi sebagai ${title} dengan penguasaan ${skillList}. Terbiasa bekerja dalam tim maupun secara mandiri untuk mencapai target pekerjaan.`

];

let summary = summaries[Math.floor(Math.random()*summaries.length)];

if(company){
summary += ` Memiliki pengalaman bekerja di ${company}.`;
};

document.getElementById("about").value = summary;

updateCV();

}

/* ============================= */
/* DOWNLOAD PDF FIX */
/* ============================= */

async function downloadPDF(){

const element = document.getElementById("cv-preview");

if(!element){
alert("CV preview tidak ditemukan");
return;
};

/* render html jadi canvas */
const canvas = await html2canvas(element,{
scale:2,
useCORS:true,
backgroundColor:"#ffffff"
});

/* convert canvas ke image */
const imgData = canvas.toDataURL("image/jpeg",1);

/* buat PDF A4 */
const { jsPDF } = window.jspdf;
const pdf = new jsPDF("p","mm","a4");

/* ukuran A4 */
const pdfWidth = 210;
const pdfHeight = 297;

/* masukkan gambar */
pdf.addImage(imgData,"JPEG",0,0,pdfWidth,pdfHeight);

/* download */
pdf.save("SmartCV.pdf");

}