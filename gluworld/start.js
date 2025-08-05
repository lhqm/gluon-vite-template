// start.mjs 或 start.js（package.json 里 type:"module"）
import { spawn } from 'node:child_process';
import http  from 'node:http';
import process from 'node:process';

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';

// 1. 启动 vite
const vite = spawn(npmCmd, ['run', 'videv'], {
    stdio: 'inherit',
    shell: true          // 关键：Windows 需要 shell
});

// 2. 轮询检测 vite 是否就绪
function checkViteReady() {
    const req = http.get('http://localhost:5173', (res) => {
        if (res.statusCode === 200) {
            console.log('✅ Vite 已启动，开始执行 dev...');
            spawn(npmCmd, ['run', 'dev'], {
                stdio: 'inherit',
                shell: true    // 同样加上
            });
        } else {
            setTimeout(checkViteReady, 500);
        }
    });
    req.on('error', () => setTimeout(checkViteReady, 500));
}

checkViteReady();