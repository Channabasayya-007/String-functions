function analyze() {
    let str = document.getElementById("inputString").value.trim();
    let length = str.length;
    let upper = str.toUpperCase();
    let lower = str.toLowerCase();
    let words = str.split(/\s+/).filter(word => word.length > 0);
    let wordCount = words.length;
    let vowelsList = "aeiouAEIOU";
    let vowelsCount = 0;
    let consonantsCount = 0;

    for (let char of str)
    {
        if (/[a-zA-Z]/.test(char))
        {
            if (vowelsList.includes(char))
            {
                vowelsCount++;
            } else{
                consonantsCount++;
            }
        }
    }

    // Middle character's logic
    let middle = "Not Accumulated";
    if (wordCount === 1) {
        let single = words[0];
        let len = single.length;
        if (len % 2 === 0) {
            let mid = len / 2;
            middle = single[mid - 1] + single[mid];
        } else {
            let mid = Math.floor(len / 2);
            middle = single[mid];
        }
    }

    // Camel case's logic
    let camel = "";
    if (wordCount > 0) {
        camel = words[0].toLowerCase();
        for (let i = 1; i < words.length; i++)
        {
            camel += words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
        }
    }

    // Display results
    document.getElementById("length").textContent = length;
    document.getElementById("uppercase").textContent = upper;
    document.getElementById("lowercase").textContent = lower;
    document.getElementById("middle").textContent = middle;
    document.getElementById("words").textContent = wordCount;
    document.getElementById("vowels").textContent = vowelsCount;
    document.getElementById("consonants").textContent = consonantsCount;
    document.getElementById("camelcase").textContent = camel;
}
