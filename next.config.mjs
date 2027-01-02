// 첫 화면의 테마 스크립트와 Next.js가 넣는 스크립트 때문에 인라인을 허용합니다. eval은 개발 서버에서만 씁니다.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // /demo 아래는 다른 앱의 화면이므로 헤더를 붙이지 않습니다.
  async headers() {
    return [
      {
        source: "/((?!demo(?:/|$)).*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=15552000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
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
