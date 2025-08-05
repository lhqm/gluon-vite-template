# gluon+vite+vue3整合项目
整合了一下gluon和glugon的使用，并且现在能支持vue3了。
# 如何运行
在gluworld项目下的package.json里执行start脚本即可。系统会先启动vite，再以测试环境启动gluon，同时gluon启动代码会读到测试环境并打开vite项目。
在这里面IPC可以正常使用
# 如何打包
先打包vite到dist文件夹（默认的也是这个），再到glugun里执行构建程序。
glugun默认打包的是一个快启动程序，如果需要完整的exe请依赖pkg

# 开源协议
项目引用自gluon和glugun，请给这位伟大的作者点上一个star！开源协议继承自上游的MIT协议。
