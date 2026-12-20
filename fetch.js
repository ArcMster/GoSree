const url = "https://ibb.co/dswpBmM7";
fetch(url).then(r => r.text()).then(html => console.log(html.match(/https:\/\/i\.ibb\.co\/[^"']+/)?.[0]));
