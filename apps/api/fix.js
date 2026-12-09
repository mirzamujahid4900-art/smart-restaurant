const fs = require("fs");
let t = fs.readFileSync("prisma/schema.prisma", "utf8");
t = t.replace(/enum (\w+) \{([^}]+)\}/g, (m, name, vals) => {
  const list = vals.trim().split(/\s+/);
  return "enum " + name + " {\n  " + list.join("\n  ") + "\n}";
});
fs.writeFileSync("prisma/schema.prisma", t);
console.log("fixed");