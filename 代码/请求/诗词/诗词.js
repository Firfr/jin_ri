// 诗词.js - 处理 /shi_ci 路由的请求

const fn处理诗词 = require("./处理诗词");
module.exports = function fn诗词(req, res) {
  console.log(`为用户【${req.当前用户?.用户名}】返回 诗词 数据`);

  let _原始类型 = req.query.t;

  try {
    res.json(fn处理诗词(_原始类型));
  } catch (error) {
    console.error("❌ 处理 诗词 请求时发生错误:", error.message);
    res.status(500).json({
      错误: "服务器内部错误",
      消息: "处理请求时发生错误",
    });
  }
};
