// استخدمت إصدار v1 المستقر بدلاً من v1beta
const API_KEY = "AIzaSyDthheSE7WTK_lKvdvz2qcdEF-mdN6u6Vk"; 
const btn = document.getElementById('generateBtn');
const output = document.getElementById('codeOutput');

btn.addEventListener('click', async () => {
    const text = document.getElementById('userInput').value;
    if(!text) {
        alert("اكتب شي أولاً!");
        return;
    }

    output.innerText = "جاري الاتصال بالعقل الاصطناعي... ✨";

    try {
        // تحديث الرابط إلى v1 والموديل إلى gemini-1.5-flash الأسرع
        const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: `أنت مبرمج محترف، حول النص التالي إلى كود برمجي فقط: ${text}` }]
                }]
            })
        });

        const data = await response.json();

        if (data.candidates && data.candidates[0].content) {
            const code = data.candidates[0].content.parts[0].text;
            output.innerText = code;
            document.getElementById('copyBtn').style.display = 'block';
        } else {
            output.innerText = "الـ API رجع استجابة فارغة، تأكد من إعدادات المفتاح.";
            console.log(data);
        }

    } catch (error) {
        output.innerText = "صار خطأ بالتحويل، جرب مرة ثانية.";
        console.error(error);
    }
});
