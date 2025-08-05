import * as Gluon from '@gluon-framework/gluon';
import {register} from "./ipc/js/ipcRegister.js";

// 看是否在测试环境，先去掉前两个系统参数
const args = process.argv.slice(2);
//找到参数列
const envArg = args.find(arg => arg.startsWith('--NODE_ENV='));
const nodeEnv = envArg ? envArg.split('=')[1] : 'prod';
// 判断是否生产环境
const isDev = nodeEnv === 'dev';

(async () => {
  const browsers = process.argv.slice(2).filter(x => !x.startsWith('-'));
  // 指定主窗口实例
  let mainWindow
  // 判断用户是否有系统webview之外的其他浏览器
  if (browsers.length > 0) {
    // use argv as browsers to use
    for (const forceBrowser of browsers) {
      mainWindow= await Gluon.open(isDev?'http://localhost:5173':'./dist/index.html', {
        windowSize: [ 800, 500 ],
        allowHTTP:true,
        forceBrowser
      });
    }
    return;
  }
  mainWindow = await Gluon.open(isDev?'http://localhost:5173':'./dist/index.html', {
    windowSize: [ 800, 500 ],
    allowHTTP:true
  });
// 注册IPC
  register(mainWindow)
})();