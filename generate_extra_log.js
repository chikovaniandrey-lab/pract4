const fs = require('fs');
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const p = n => String(n).padStart(2, "0");
const clf = d => `${p(d.getUTCDate())}/${MONTHS[d.getUTCMonth()]}/${d.getUTCFullYear()}:${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())} +0000`;

const ips = ["192.168.1.10", "10.0.0.5"];
const paths = ["/health", "/api/version", "/api/status"];
const start = new Date("2024-11-10T12:00:00Z").getTime();
const lines = [];
for (let i = 0; i < 20; i++) {
  const ts = new Date(start + i * 10000);
  lines.push(`${ips[i % 2]} - - [${clf(ts)}] "GET ${paths[i % 3]} HTTP/1.1" 200 ${300 + i * 10} "-" "Expo/1.0"`);
}
fs.writeFileSync('session.log', lines.join('\n') + '\n');
console.log(`Сгенерировано ${lines.length} строк в session.log`);
