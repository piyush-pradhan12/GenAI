import dotenv from 'dotenv';

dotenv.config({ path: './pi.env' });

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
  console.error("Error: GEMINI_API_KEY environment variable is not set.");
  process.exit(1);
}

async function main() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: "Compare VSSUT and CET with full description" }],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("An API error occurred:", response.status, response.statusText);
      console.error("Error details:", errorData);
      return;
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;
    console.log(text);
  } catch (error) {
    console.error("A network or fetch error occurred:", error);
  }
}
main();