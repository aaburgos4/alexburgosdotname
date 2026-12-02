const today = new Date();
const graduationYear = 2012;
const may = 4; // Date months are zero-indexed.
const years = today.getFullYear() - graduationYear - Number(today.getMonth() < may);

document.getElementById("experience-years").textContent = years;
