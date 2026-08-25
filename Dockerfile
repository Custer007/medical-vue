# 使用轻量nginx镜像
FROM nginx:alpine
# 把vue打包出来dist目录复制到nginx网页目录
COPY dist/ /usr/share/nginx/html/
# 复制nginx配置，处理vue history路由模式（如果你的vue用history模式必须配置）
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx","-g","daemon off;"]