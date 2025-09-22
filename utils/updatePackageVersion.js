import fs from "fs";
import semver from "semver";
import path from "path";
import { fileURLToPath } from "url";

// 解决 __dirname 在 ESM 里不存在的问题
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageJsonPath = path.join(__dirname, "../package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

const currentVersion = packageJson.version;
const newVersion = semver.inc(currentVersion, "patch"); // 可改成 'minor' 或 'major'

packageJson.version = newVersion;
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log(`✅ Version updated to ${newVersion}`);
