export default {
    async fetch(request) {
        try {
            const url = new URL(request.url);

            // 使用正则匹配 /bing-ohr/[id].jpg 格式的路径
            // 支持可选的区域前缀（如 /bing-ohr/cn/id.jpg）和可选的查询参数
            const match = url.pathname.match(/^\/bing-ohr(?:\/(cn))?\/([^\/]+\.jpg)$/i);

            if (match) {
                // 提取区域标识（cn或undefined）和图片ID
                const [, region, imageId] = match;

                // 决定使用的前缀（cn或www）
                const prefix = region === 'cn' ? 'cn' : 'www';

                // 构建目标URL，确保正确处理文件名
                const imageKey = imageId.replace(/\.jpg$/i, '_UHD.jpg');
                const searchParams = url.searchParams.toString();
                const remote = `https://${prefix}.bing.com/th?id=OHR.${imageKey}${searchParams ? `&${searchParams}` : ''}`;

                // 转发请求并设置缓存
                const response = await fetch(remote, {
                    method: request.method,
                    headers: request.headers,
                    body: request.body,
                    redirect: 'follow'
                });

                // 创建新的响应对象，保留原状态码和状态文本
                const headers = new Headers(response.headers);

                // 图片资源设置长期缓存（1年），并标记为不可变
                headers.set('Cache-Control', 'public, max-age=31536000, immutable');

                // 允许跨域访问
                headers.set('Access-Control-Allow-Origin', '*');
                headers.set('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');

                // 确保内容类型正确
                if (!headers.has('Content-Type')) {
                    headers.set('Content-Type', 'image/jpeg');
                }

                return new Response(response.body, {
                    status: response.status,
                    statusText: response.statusText,
                    headers: headers
                });
            }

            // 不匹配则转发原请求
            return await fetch(request);
        } catch (error) {
            // 错误处理
            console.error('Error in fetch handler:', error);
            return new Response(`Error: ${error.message}`, {
                status: 500,
                headers: {
                    'Content-Type': 'text/plain; charset=utf-8'
                }
            });
        }
    }
};