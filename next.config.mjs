/** @type {import('next').NextConfig} */
const nextConfig = {
  // 로그인 없는 영어 학습 데모(demo-eng 서비스)로 넘깁니다. 다른 데모는 nginx가 넘깁니다.
  async rewrites() {
    return [
      { source: "/demo/eng", destination: "http://127.0.0.1:3710/demo/eng" },
      {
        source: "/demo/eng/:path*",
        destination: "http://127.0.0.1:3710/demo/eng/:path*",
      },
    ];
  },
};

export default nextConfig;
