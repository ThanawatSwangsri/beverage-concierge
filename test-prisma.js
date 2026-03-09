const { execSync } = require('child_process');
try {
  console.log("Running prisma db push...");
  const out = execSync('npx prisma db push --accept-data-loss', { encoding: 'utf8', env: process.env });
  console.log("SUCCESS");
  console.log(out);
} catch (e) {
  console.log("FAILED");
  console.log("STDOUT:", e.stdout);
  console.log("STDERR:", e.stderr);
}
