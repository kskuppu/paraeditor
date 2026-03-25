const text = "அம்மா அப்பா அம்மா";
const words = text.trim().split(/\s+/).filter(word => word.length > 0);
console.log("Words:", words);
console.log("Count:", words.length);

const seen = new Set();
const duplicates = [];
words.forEach(w => {
    if (seen.has(w)) duplicates.push(w);
    seen.add(w);
});
console.log("Duplicates:", duplicates);
