import * as Gluon from '@gluon-framework/gluon';
import {connectToChrome, getTitle} from "./cdp/index.js";
/**
 * IPC注册容器
 * @param window 窗口实例
 */
export function register(window){
    console.log('register are running to init IPC.....')
    // IPC: 检查是否成功连接浏览器
    window.ipc.on('check-chrome', async () => {
        try {
            await connectToChrome();
            return { connected: true };
        } catch (e) {
            return { connected: false, error: e.message };
        }
    });

// IPC: 示例调用页面操作（如获取标题）
    window.ipc.on('get-page-title', async () => {
        return getTitle()
    });
}