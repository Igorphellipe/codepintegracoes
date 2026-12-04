const theme = {
            theme: {
                extend: {
                    colors: {
                        primary: '#00f0ff',
                        secondary: '#e2e8f0',
                        accent: '#a855f7',
                        success: '#34d399',
                        warning: '#fbbf24',
                        neon: {
                            cyan: '#00f0ff',
                            violet: '#a855f7',
                            blue: '#3b82f6',
                            green: '#34d399',
                            amber: '#fbbf24',
                            pink: '#f472b6',
                        },
                        surface: {
                            deep: '#06060b',
                            base: '#0a0a12',
                            card: '#10101a',
                            hover: '#16162a',
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        heading: ['Space Grotesk', 'Inter', 'sans-serif'],
                    }
                }
            }
        };
module.exports = {
  ...theme,
  content: ['./index.html', './pages/**/*.html', './projetos/**/*.html', './sites-para-buffet/**/*.html', './js/**/*.js'],
};
