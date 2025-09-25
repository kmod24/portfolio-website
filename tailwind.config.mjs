/** @type {import('tailwindcss').Config} */


export default {
    content: [
      "./pages/**/*.{js,jsx,mdx,ts,tsx}",
      "./components/**/*.{js,jsx,mdx,ts,tsx}",
      "./app/**/*.{js,jsx,mdx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          lightHover: '#fcf4ff',
          darkHover: '#2a004a',
          darkTheme: '#11001f',
        },
        fontFamily: {
          Outfit: ["var(--font-outfit)"], // ← use the variables, not "Outfit"
          Ovo: ["var(--font-ovo)"],       // ← use the variables, not "Ovo"
        },
        boxShadow:{
          'black' : '4px 4px 0 #000',
          'white' : '4px 4px 0 #fff'
        },
        gridTemplateColumns: {
          'auto' : 'repeat(auto-fit, minmax(200px, 1fr))'
        }
      },
    },
    plugins: [],
  }
  