# Weather Dashboard

A beautiful, responsive weather dashboard with dynamic backgrounds and weather icons that change based on weather conditions.

## Features

- 🌤️ **Dynamic Weather Icons**: Beautiful Font Awesome icons that change based on weather conditions
- 🎨 **Dynamic Backgrounds**: Background gradients that adapt to weather conditions (sunny, rainy, cloudy, snowy, stormy, night)
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🔍 **City Search**: Search for any city worldwide
- 💾 **Local Storage**: Remembers your last searched city
- 🌙 **Day/Night Detection**: Automatically shows sun or moon based on time of day
- ⚡ **Real-time Data**: Live weather data from OpenWeatherMap API
- 🎭 **Demo Mode**: Works without API key for testing

## Weather Conditions Supported

- ☀️ **Sunny**: Warm orange/pink gradient with sun icon
- 🌧️ **Rainy**: Blue gradient with rain cloud icon
- ☁️ **Cloudy**: Soft blue/pink gradient with cloud icon
- ❄️ **Snowy**: Purple/pink gradient with snowflake icon
- ⚡ **Stormy**: Dark gradient with lightning bolt icon
- 🌙 **Night**: Dark gradient with moon icon

## Quick Start

1. **Clone or download** the project files
2. **Open `index.html`** in your web browser
3. **Start using** the weather dashboard!

The app works in demo mode by default, so you can test it immediately.

## API Setup (Optional)

To get real weather data:

1. Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api)
2. Replace `'YOUR_API_KEY'` in `script.js` with your actual API key
3. The app will automatically switch to real API mode

## Demo Cities

In demo mode, try these cities:
- London (Cloudy)
- Tokyo (Sunny)
- New York (Rainy)
- Paris (Clear)
- Sydney (Sunny)

## File Structure

```
weather-dashboard/
├── index.html          # Main HTML structure
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Modern JavaScript with async/await
- **Font Awesome**: Beautiful weather icons
- **Google Fonts**: Inter font family
- **OpenWeatherMap API**: Real weather data

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Features in Detail

### Dynamic Backgrounds
The background changes based on weather conditions:
- **Sunny**: Warm orange to pink gradient
- **Rainy**: Blue gradient
- **Cloudy**: Soft blue to pink gradient
- **Snowy**: Purple to pink gradient
- **Stormy**: Dark gray gradient
- **Night**: Dark blue gradient

### Weather Icons
Beautiful animated icons that represent:
- ☀️ Sun (daytime clear weather)
- 🌙 Moon (nighttime clear weather)
- ☁️ Cloud (cloudy weather)
- 🌧️ Rain cloud (rainy weather)
- ❄️ Snowflake (snowy weather)
- ⚡ Lightning bolt (stormy weather)
- 🌫️ Smog (foggy weather)

### Responsive Design
- Mobile-first approach
- Flexible layouts
- Touch-friendly interface
- Optimized for all screen sizes

### User Experience
- Smooth animations and transitions
- Loading states
- Error handling
- Local storage for user preferences
- Keyboard navigation support

## Customization

### Changing Colors
Edit the CSS variables in `styles.css` to customize the color scheme:

```css
/* Weather condition backgrounds */
body.sunny {
    background: linear-gradient(135deg, #your-color1 0%, #your-color2 100%);
}
```

### Adding New Weather Conditions
To add new weather conditions, update both the CSS and JavaScript:

1. Add CSS class in `styles.css`
2. Add case in `updateWeatherIcon()` and `updateBackground()` methods in `script.js`

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## Support

If you have any questions or need help, please open an issue on the project repository.

---

**Enjoy your beautiful weather dashboard!** 🌤️
