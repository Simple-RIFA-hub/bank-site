/** @type {import('tailwindcss').Config} */
const plugins = require('tailwindcss/plugin')
const rotateY =plugins(function({addUtilities}){
  addUtilities({
    '.rotate-y-180':{
      transform:'rotateY(180deg)'
    },
     '.-rotate-y-180':{
      transform:'rotateY(-180deg)'
    },

  })
})


module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      colors:{
        "primary-color":"#001F47",
        "secondary-color":"#003F94",
        "tertiary-color":"#F1B10E",
        "fourth-color":"#FFFFFF",
        "fifth-color":"#000000"
      },
      fontFamily:{
        'poppins':['Poppins', 'sans-serif'],
        'miniver':['Miniver', 'cursive'],
        
      },
      screens:{
        'sm':'480px',
        'md':'768px',
        'lg':'976px',
        'xl':'1440px',
      }
    },
  },
  plugins: [rotateY],
}

