/**
 * dsh-zipfix-ui 的 Host 半：注册侧边栏 UI 使用的 `/zipfix-api` HTTP 接口。
 *
 * 修复逻辑完全复用 `dsh-zipfix` 包的 lib（与 5 个 agent 工具同一套实现），
 * 本包只负责「浏览器上传 → 本机处理 → 下载/解压」的搬运与安全边界。
 */

import { installZipfixWebApi } from '../dsh-zipfix-plugin/lib/webapi.js';

/** Cordis 插件名。 */
export const name = 'dsh-zipfix-ui';

/**
 * 硬依赖宿主服务，避免冷启动时 webServer/connection 尚未就绪导致静默不注册路由：
 * - webServer：/zipfix-api 路由的注册目标
 * - connection：宿主认证（Host/Origin 围栏 + 浏览器会话）
 */
export const inject = ['webServer', 'connection'];

/**
 * 注册 HTTP API，并随插件卸载释放路由与临时目录。
 * @param {object} ctx Host 插件上下文
 */
export function apply(ctx) {
  ctx.effect(() => installZipfixWebApi(ctx), 'zipfix-ui: web api');
}
