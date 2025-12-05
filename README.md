# 🎂 Birthday Celebration Website

A beautiful, interactive, and animated birthday website with a smooth step-by-step flow. This website features a modern, aesthetic design with pastel colors, smooth animations, and interactive elements to make the birthday celebration special.

## ✨ Features

- 🎉 Animated confetti effects
- 🎵 Background music toggle
- ✨ Smooth scroll animations
- 📱 Fully responsive design
- 🖱️ Custom cursor effects
- 🎨 Pastel color scheme
- 🎈 Interactive elements
- 🎂 Birthday wishes section
- 💌 Personal message section

## 🚀 How to Use

1. **Personalize the Content**
   - Open `index.html` in a text editor
   - Replace `[Friend's Name]` with the birthday person's name
   - Update the personal message in the "From Me" section
   - Customize the wishes in the wishes section

2. **Add Custom GIFs**
   - Replace the GIF URLs in the HTML with your own GIFs
   - Recommended sources: GIPHY, Tenor, or create your own
   - Update the image paths in the HTML accordingly

3. **Change the Music**
   - Replace the music file in the `assets/music` directory
   - Update the audio source in the HTML

4. **Test Locally**
   - Open `index.html` in a web browser
   - Test all interactive elements
   - Check responsiveness on different devices

## 🎨 Customization

### Colors
Edit the CSS variables in `css/style.css` to change the color scheme:

```css
:root {
    --primary: #FF9AA2;
    --secondary: #FFB7B2;
    --accent: #FFDAC1;
    --light: #E2F0CB;
    --highlight: #B5EAD7;
    --text: #5E5E5E;
}
```

### Animations
Adjust animation timings and effects in `js/main.js` and `js/confetti.js`.

## 🌐 Deployment

To make the website accessible online:

1. **Netlify**
   - Drag and drop the project folder to Netlify
   - Or connect your GitHub repository

2. **GitHub Pages**
   - Create a new repository
   - Upload all files
   - Enable GitHub Pages in the repository settings

## 📱 Mobile Responsiveness

The website is fully responsive and works on all device sizes. Tested on:
- Desktop (1920x1080)
- Laptop (1366x768)
- Tablet (768x1024)
- Mobile (375x667)

## 🎵 Adding Background Music

1. Add your music file to the `assets/music` directory
2. Update the audio source in the HTML:
   ```html
   <audio id="bg-music" loop>
       <source src="path/to/your/music.mp3" type="audio/mpeg">
       Your browser does not support the audio element.
   </audio>
   ```

## 🎨 Custom Cursor

The custom cursor effect can be customized in `js/main.js` in the `createCursorEffects()` function.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 💖 Made with Love

Created with ❤️ for special birthdays!
