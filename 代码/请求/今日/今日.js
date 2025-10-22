// 今日.js - 处理 /jin_ri 路由的请求

const fn今日信息 = require("./获取今日信息");
module.exports = function fn今日(req, res) {
  console.log(`为用户【${req.当前用户?.用户名}】返回 今日日历 数据`);
  try {
    res.json(fn今日信息());
  } catch (error) {
    console.error("❌ 处理今日信息请求时发生错误:", error.message);
    res.status(500).json({
      错误: "服务器内部错误",
      消息: "处理请求时发生错误",
    });
  }
}

