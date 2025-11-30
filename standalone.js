#!/usr/bin/env node

/**
 * Copilot Configurator - 독립 실행 스크립트
 * VS Code 확장 없이도 설정을 적용할 수 있습니다.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// 설정 파일 경로
function getVSCodeSettingsPath() {
  const platform = os.platform();
  let settingsPath = '';

  if (platform === 'win32') {
    settingsPath = path.join(process.env.APPDATA || '', 'Code', 'User', 'settings.json');
  } else if (platform === 'darwin') {
    settingsPath = path.join(os.homedir(), 'Library', 'Application Support', 'Code', 'User', 'settings.json');
  } else {
    settingsPath = path.join(os.homedir(), '.config', 'Code', 'User', 'settings.json');
  }

  return settingsPath;
}

// 마크다운에서 프로필 추출
function extractProfilesFromMarkdown(markdownPath) {
  const content = fs.readFileSync(markdownPath, 'utf-8');
  const profiles = {};

  const lines = content.split('\n');
  let currentProfile = null;
  let inCodeBlock = false;
  let jsonBuffer = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // 프로필 타입 감지
    if (line.includes('### 초급 사용자')) {
      currentProfile = 'beginner';
      jsonBuffer = '';
    } else if (line.includes('### 중급 사용자')) {
      currentProfile = 'intermediate';
      jsonBuffer = '';
    } else if (line.includes('### 고급 사용자')) {
      currentProfile = 'advanced';
      jsonBuffer = '';
    }

    // JSON 코드 블록 감지
    if (line.startsWith('```json')) {
      inCodeBlock = true;
      continue;
    }

    if (line.startsWith('```') && inCodeBlock) {
      inCodeBlock = false;
      if (currentProfile && jsonBuffer) {
        try {
          profiles[currentProfile] = JSON.parse(jsonBuffer);
        } catch (e) {
          console.error(`Failed to parse ${currentProfile} profile:`, e);
        }
      }
      jsonBuffer = '';
      continue;
    }

    if (inCodeBlock) {
      jsonBuffer += line + '\n';
    }
  }

  return profiles;
}

// 설정 적용
function applySettings(settings) {
  const settingsPath = getVSCodeSettingsPath();

  if (!fs.existsSync(settingsPath)) {
    console.log('VS Code settings.json not found. Creating new file...');
    const settingsDir = path.dirname(settingsPath);
    if (!fs.existsSync(settingsDir)) {
      fs.mkdirSync(settingsDir, { recursive: true });
    }
    fs.writeFileSync(settingsPath, '{}', 'utf-8');
  }

  // 기존 설정 읽기
  let currentSettings = {};
  try {
    const content = fs.readFileSync(settingsPath, 'utf-8');
    currentSettings = JSON.parse(content);
  } catch (e) {
    console.error('Failed to parse existing settings:', e);
    currentSettings = {};
  }

  // 백업 생성
  const backupPath = settingsPath + `.backup.${Date.now()}`;
  fs.writeFileSync(backupPath, JSON.stringify(currentSettings, null, 2), 'utf-8');
  console.log(`✅ Backup created: ${backupPath}`);

  // 새 설정 병합
  const mergedSettings = { ...currentSettings, ...settings };

  // 설정 저장
  fs.writeFileSync(settingsPath, JSON.stringify(mergedSettings, null, 2), 'utf-8');
  console.log(`✅ Settings applied to: ${settingsPath}`);

  return Object.keys(settings).length;
}

// 메인 함수
function main() {
  const args = process.argv.slice(2);
  
  console.log('🚀 Copilot Configurator - Standalone Script\n');

  // 도움말
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node standalone.js [options]\n');
    console.log('Options:');
    console.log('  --profile <type>    Apply specific profile (beginner|intermediate|advanced)');
    console.log('  --guide <path>      Path to settings guide markdown file');
    console.log('  --list              List available profiles');
    console.log('  --backup            Create backup only');
    console.log('  --restore <path>    Restore from backup file');
    console.log('  --help, -h          Show this help message\n');
    console.log('Examples:');
    console.log('  node standalone.js --profile intermediate');
    console.log('  node standalone.js --guide ./COPILOT_SETTINGS_GUIDE.md --profile advanced');
    console.log('  node standalone.js --restore settings.json.backup.1234567890');
    return;
  }

  // 가이드 파일 경로
  let guidePath = path.join(__dirname, 'COPILOT_SETTINGS_GUIDE.md');
  const guideIndex = args.indexOf('--guide');
  if (guideIndex !== -1 && args[guideIndex + 1]) {
    guidePath = path.resolve(args[guideIndex + 1]);
  }

  // 가이드 파일 확인
  if (!fs.existsSync(guidePath)) {
    console.error(`❌ Guide file not found: ${guidePath}`);
    console.log('Please specify the guide file with --guide option');
    return;
  }

  // 프로필 추출
  const profiles = extractProfilesFromMarkdown(guidePath);

  // 프로필 목록 표시
  if (args.includes('--list')) {
    console.log('Available profiles:\n');
    for (const [name, settings] of Object.entries(profiles)) {
      console.log(`📋 ${name}:`);
      console.log(`   Settings count: ${Object.keys(settings).length}`);
      console.log(`   Main features: ${Object.keys(settings).slice(0, 3).join(', ')}...\n`);
    }
    return;
  }

  // 백업만 생성
  if (args.includes('--backup')) {
    const settingsPath = getVSCodeSettingsPath();
    if (fs.existsSync(settingsPath)) {
      const currentSettings = JSON.parse(fs.readFileSync(settingsPath, 'utf-8'));
      const backupPath = settingsPath + `.backup.${Date.now()}`;
      fs.writeFileSync(backupPath, JSON.stringify(currentSettings, null, 2), 'utf-8');
      console.log(`✅ Backup created: ${backupPath}`);
    } else {
      console.log('❌ No settings file found to backup');
    }
    return;
  }

  // 백업 복원
  const restoreIndex = args.indexOf('--restore');
  if (restoreIndex !== -1 && args[restoreIndex + 1]) {
    const backupPath = path.resolve(args[restoreIndex + 1]);
    if (fs.existsSync(backupPath)) {
      const settingsPath = getVSCodeSettingsPath();
      const backupContent = fs.readFileSync(backupPath, 'utf-8');
      fs.writeFileSync(settingsPath, backupContent, 'utf-8');
      console.log(`✅ Settings restored from: ${backupPath}`);
    } else {
      console.error(`❌ Backup file not found: ${backupPath}`);
    }
    return;
  }

  // 프로필 적용
  const profileIndex = args.indexOf('--profile');
  let profileType = 'intermediate'; // 기본값

  if (profileIndex !== -1 && args[profileIndex + 1]) {
    profileType = args[profileIndex + 1];
  }

  if (!profiles[profileType]) {
    console.error(`❌ Profile '${profileType}' not found`);
    console.log('Available profiles:', Object.keys(profiles).join(', '));
    return;
  }

  console.log(`Applying '${profileType}' profile...\n`);
  const count = applySettings(profiles[profileType]);
  
  console.log(`\n✅ Successfully applied ${count} settings!`);
  console.log('\n💡 Please restart VS Code to apply all changes.\n');
}

// 실행
main();
