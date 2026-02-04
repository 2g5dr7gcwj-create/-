const API_KEY = "AIzaSyDthheSE7WTK_lKvdvz2qcdEF-mdN6u6Vk"; // متاح للاستخدام
const btn = document.getElementById('generateBtn');
const output = document.getElementById('codeOutput');

btn.addEventListener('click', async () => {
    const text = document.getElementById('userInput').value;
    if(!text) return alert("اكتب شي أولاً!");

    output.innerText = "جاري الاتصال بعقل الذكاء الاصطناعي... 🧠";

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: `قم بتحويل النص التالي لكود برمجي فقط: ${text}` }] }]
            })
        });

        const data = await response.json();
        const code = data.candidates[0].content.parts[0].text;
        output.innerText = code;
        document.getElementById('copyBtn').style.display = 'block';
    } catch (error) {
        output.innerText = "صار خطأ بالتحويل، تأكد من النت أو المفتاح.";
        console.error(error);
    }
});
