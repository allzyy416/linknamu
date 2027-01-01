/** @type {import('next').NextConfig} */
const nextConfig = {
  // 로그인 없는 데모(demo-eng, demo-insure, demo-jpn, demo-scan 서비스)로 넘깁니다. 다른 데모는 nginx가 넘깁니다.
  async rewrites() {
    return [
      { source: "/demo/eng", destination: "http://127.0.0.1:3710/demo/eng" },
      {
        source: "/demo/eng/:path*",
        destination: "http://127.0.0.1:3710/demo/eng/:path*",
      },
      {
        source: "/demo/insure",
        destination: "http://127.0.0.1:4010/demo/insure",
      },
      {
        source: "/demo/insure/:path*",
        destination: "http://127.0.0.1:4010/demo/insure/:path*",
      },
      { source: "/demo/jpn", destination: "http://127.0.0.1:3910/demo/jpn" },
      {
        source: "/demo/jpn/:path*",
        destination: "http://127.0.0.1:3910/demo/jpn/:path*",
      },
      { source: "/demo/scan", destination: "http://127.0.0.1:3810/demo/scan" },
      {
        source: "/demo/scan/:path*",
        destination: "http://127.0.0.1:3810/demo/scan/:path*",
      },
    ];
  },
};

export default nextConfig;
