# TheMUZIKA 原创音乐网站

TheMUZIKA 是一个音乐社区前端原型。访客可以浏览音乐分享卡片、用 SoundCloud 播放器试听作品，或在乐队页面查看示例成员资料。

## 本地预览

在仓库根目录运行以下命令，然后打开 [本地首页](http://localhost:8000/)。

```sh
python -m http.server 8000
```

## 页面与实现

| 页面 | 功能 |
| --- | --- |
| [首页](index.html) | 导航至音乐分享与乐队页面 |
| [音乐分享](share.html) | 音乐卡片、分类和嵌入式 SoundCloud 播放器 |
| [乐队](band.html) | 从 Random User API 获取示例成员资料 |
| [注册](signup.html) | 提交时检查邮箱格式及两次密码是否一致 |
| [登录](login.html) | 登录表单的界面演示 |

五个页面使用 HTML、CSS 和原生 JavaScript 实现。布局采用 Flexbox、Grid 和 768 px 媒体查询。登录和注册只在浏览器内演示，不会创建账户或发送凭据。音乐播放与示例成员资料依赖各自的第三方服务。
