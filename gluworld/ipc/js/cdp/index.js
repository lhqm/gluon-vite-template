import CDP from 'chrome-remote-interface';
import net from 'net';

const CHROME_PORT = 10086;
let chromeClient = null; // 🔁 全局复用的连接单例
let chromeTarget = null; // 当前的 tab

// 检测端口是否可用
export async function isPortOpen(port, host = 'localhost') {
    return new Promise((resolve) => {
        const socket = new net.Socket();
        socket.setTimeout(1000);
        socket.once('connect', () => {
            socket.destroy();
            resolve(true);
        });
        socket.once('timeout', () => {
            socket.destroy();
            resolve(false);
        });
        socket.once('error', () => {
            resolve(false);
        });
        socket.connect(port, host);
    });
}

// 尝试连接 Chrome DevTools
export async function connectToChrome() {
    if (chromeClient) return chromeClient;

    const portOpen = await isPortOpen(CHROME_PORT);
    if (!portOpen) throw new Error(`端口 ${CHROME_PORT} 未开启或 Chrome 未启动远程调试`);

    // 连接到 DevTools
    chromeClient = await CDP({port: CHROME_PORT});

    // 自动 attach 第一个标签页
    chromeTarget = chromeClient;

    console.log('✅ 成功连接 Chrome DevTools');
    return chromeClient;
}

export async function getTitle() {
    if (!chromeClient) throw new Error('尚未连接 Chrome');
    const {Runtime} = chromeClient;
    const result = await Runtime.evaluate({expression: 'document.title'});
    return result.result.value;
}