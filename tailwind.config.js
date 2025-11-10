/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // 告诉 Tailwind 扫描 src 文件夹里所有的 JS/JSX 文件
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}