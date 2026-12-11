import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const androidDir = path.join(rootDir, 'android');
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
const stringsPath = path.join(androidDir, 'app', 'src', 'main', 'res', 'values', 'strings.xml');
const bgColorPath = path.join(androidDir, 'app', 'src', 'main', 'res', 'values', 'ic_launcher_background.xml');
const gradlewPath = path.join(androidDir, 'gradlew');
const gradlePropsPath = path.join(androidDir, 'gradle.properties');

if (!fs.existsSync(androidDir)) {
  console.log('Generating Capacitor Android project...');
  execSync('npx cap add android', { stdio: 'inherit', cwd: rootDir });
  execSync('npx cap sync android', { stdio: 'inherit', cwd: rootDir });
}

if (fs.existsSync(gradlewPath)) {
  fs.chmodSync(gradlewPath, 0o755);
}

// Tune Gradle JVM memory & UTF-8 encoding for reliable CI/APK builds
if (fs.existsSync(gradlePropsPath)) {
  let gradleProps = fs.readFileSync(gradlePropsPath, 'utf8');
  if (/^org\.gradle\.jvmargs=.*$/m.test(gradleProps)) {
    gradleProps = gradleProps.replace(
      /^org\.gradle\.jvmargs=.*$/m,
      'org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8'
    );
  } else {
    gradleProps += '\norg.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8\n';
  }
  fs.writeFileSync(gradlePropsPath, gradleProps, 'utf8');
}

// 1. Ensure required permissions & cleartext/network settings in AndroidManifest.xml
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');

  if (!manifest.includes('android:usesCleartextTraffic=')) {
    manifest = manifest.replace(
      '<application',
      '<application\n        android:usesCleartextTraffic="true"'
    );
  }

  const requiredPermissions = [
    'android.permission.INTERNET',
    'android.permission.RECORD_AUDIO',
    'android.permission.MODIFY_AUDIO_SETTINGS',
  ];

  for (const perm of requiredPermissions) {
    if (!manifest.includes(perm)) {
      manifest = manifest.replace(
        '</manifest>',
        `    <uses-permission android:name="${perm}" />\n</manifest>`
      );
    }
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('Updated AndroidManifest.xml with audio & network permissions.');
}

// 2. Set custom Android app name if ANDROID_APP_NAME is specified (escaped for Android aapt2 XML)
const customAppName = process.env.ANDROID_APP_NAME?.trim();
if (customAppName && fs.existsSync(stringsPath)) {
  const safeXmlAppName = customAppName
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/(?<!\\)'/g, "\\'")
    .replace(/(?<!\\)"/g, '\\"');
  let stringsXml = fs.readFileSync(stringsPath, 'utf8');
  stringsXml = stringsXml.replace(
    /<string name="app_name">.*?<\/string>/,
    `<string name="app_name">${safeXmlAppName}</string>`
  );
  stringsXml = stringsXml.replace(
    /<string name="title_activity_main">.*?<\/string>/,
    `<string name="title_activity_main">${safeXmlAppName}</string>`
  );
  fs.writeFileSync(stringsPath, stringsXml, 'utf8');
  console.log(`Set Android app_name to "${customAppName}".`);
}

// 3. Brand adaptive icon background color (#14342B)
if (fs.existsSync(bgColorPath)) {
  const bgXml = `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#14342B</color>\n</resources>\n`;
  fs.writeFileSync(bgColorPath, bgXml, 'utf8');
}

// 4. Copy or resize app launcher icons into mipmap-* directories
const iconAny = path.join(rootDir, 'public', 'pwa-512x512.png');
const iconMaskable = path.join(rootDir, 'public', 'pwa-maskable-512x512.png');
const resDir = path.join(androidDir, 'app', 'src', 'main', 'res');

if (fs.existsSync(iconAny) && fs.existsSync(resDir)) {
  const densities = [
    { dir: 'mipmap-mdpi', size: 48, fgSize: 108 },
    { dir: 'mipmap-hdpi', size: 72, fgSize: 162 },
    { dir: 'mipmap-xhdpi', size: 96, fgSize: 216 },
    { dir: 'mipmap-xxhdpi', size: 144, fgSize: 324 },
    { dir: 'mipmap-xxxhdpi', size: 192, fgSize: 432 },
  ];

  let hasConvert = false;
  try {
    execSync('which convert', { stdio: 'ignore' });
    hasConvert = true;
  } catch {
    hasConvert = false;
  }

  for (const d of densities) {
    const targetDir = path.join(resDir, d.dir);
    if (!fs.existsSync(targetDir)) continue;

    const launcherDest = path.join(targetDir, 'ic_launcher.png');
    const roundDest = path.join(targetDir, 'ic_launcher_round.png');
    const fgDest = path.join(targetDir, 'ic_launcher_foreground.png');
    const fgSource = fs.existsSync(iconMaskable) ? iconMaskable : iconAny;

    if (hasConvert) {
      execSync(`convert "${iconAny}" -resize ${d.size}x${d.size} "${launcherDest}"`);
      execSync(`convert "${iconAny}" -resize ${d.size}x${d.size} "${roundDest}"`);
      execSync(`convert "${fgSource}" -resize ${d.fgSize}x${d.fgSize} "${fgDest}"`);
    } else {
      fs.copyFileSync(iconAny, launcherDest);
      fs.copyFileSync(iconAny, roundDest);
      fs.copyFileSync(fgSource, fgDest);
    }
  }
  console.log('Updated Android launcher icons across mipmap-* densities.');
}

console.log('Android preparation completed successfully.');
