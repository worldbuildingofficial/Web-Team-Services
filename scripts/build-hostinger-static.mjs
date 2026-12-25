import { promises as fs } from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const apiBackupDir = path.join(root, ".hostinger-api-bak");
const nextOutDir = path.join(root, "out");
const outTarget = path.join(root, "hostinger-out");
const zipTarget = path.join(root, "hostinger-public_html.zip");

const staticMetaFiles = [
  path.join(root, "src", "app", "robots.ts"),
  path.join(root, "src", "app", "sitemap.ts"),
  path.join(root, "src", "app", "opengraph-image.tsx"),
];

async function main() {
  const backups = new Map();
  let apiMoved = false;

  try {
    await fs.rm(nextOutDir, { recursive: true, force: true });
    await fs.rm(outTarget, { recursive: true, force: true });
    await fs.rm(zipTarget, { force: true });
    await fs.rm(apiBackupDir, { recursive: true, force: true });

    // Temporarily move server-only API routes aside (replaced by api/contact.php in static bundle)
    try {
      await fs.access(apiDir);
      await fs.rename(apiDir, apiBackupDir);
      apiMoved = true;
    } catch {
      apiMoved = false;
    }

    // Temporarily mark metadata routes force-static for Next.js static export
    for (const filePath of staticMetaFiles) {
      const original = await fs.readFile(filePath, "utf8");
      backups.set(filePath, original);
      if (!original.includes("force-static")) {
        await fs.writeFile(
          filePath,
          `export const dynamic = "force-static";\n${original}`,
          "utf8"
        );
      }
    }

    console.log("Running Next.js static export build for Hostinger...");
    execSync("npx next build", {
      cwd: root,
      stdio: "inherit",
      env: {
        ...process.env,
        HOSTINGER_STATIC: "true",
        NEXT_PUBLIC_SITE_URL:
          process.env.NEXT_PUBLIC_SITE_URL || "https://webteamservices.com",
      },
    });

    await fs.rename(nextOutDir, outTarget);
    await fs.copyFile(
      path.join(root, "hostinger", ".htaccess"),
      path.join(outTarget, ".htaccess")
    );
    await fs.mkdir(path.join(outTarget, "api"), { recursive: true });
    await fs.copyFile(
      path.join(root, "hostinger", "contact.php"),
      path.join(outTarget, "api", "contact.php")
    );

    if (process.platform === "win32") {
      // Build zip with forward-slash entry names so Linux/Hostinger File Manager extracts directories cleanly
      const psScript = [
        "Add-Type -AssemblyName System.IO.Compression;",
        "Add-Type -AssemblyName System.IO.Compression.FileSystem;",
        `$src = '${outTarget.replace(/'/g, "''")}';`,
        `$dst = '${zipTarget.replace(/'/g, "''")}';`,
        "$zip = [System.IO.Compression.ZipFile]::Open($dst, [System.IO.Compression.ZipArchiveMode]::Create);",
        "try {",
        "  Get-ChildItem -Path $src -Recurse -Force -File | ForEach-Object {",
        "    $rel = $_.FullName.Substring($src.Length + 1).Replace('\\', '/');",
        "    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null;",
        "  }",
        "} finally { $zip.Dispose(); }",
      ].join(" ");
      execSync(`powershell -NoProfile -Command "${psScript.replace(/"/g, '\\"')}"`, {
        stdio: "inherit",
      });
    } else {
      execSync(`zip -r "${zipTarget}" .`, { cwd: outTarget, stdio: "inherit" });
    }

    console.log("\nHostinger static bundle ready:");
    console.log(`- Folder: ${outTarget}`);
    console.log(`- Upload Zip: ${zipTarget}`);
  } finally {
    for (const [filePath, original] of backups.entries()) {
      await fs.writeFile(filePath, original, "utf8");
    }
    if (apiMoved) {
      await fs.rename(apiBackupDir, apiDir);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
