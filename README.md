# 💱 Currency Converter

A responsive Currency Converter web application built using **HTML, CSS, and JavaScript**. It allows users to convert an amount from one currency to another using real-time exchange-rate data from ExchangeRate-API.

## 🌐 Live Demo

[Currency Converter](https://pavan-sharma-2927.github.io/currency-converter/)

## ✨ Features

- Convert currencies between different countries.
- Support for multiple international currencies.
- Dynamic currency selection using dropdown menus.
- Display country flags based on selected currencies.
- Fetch exchange rates using ExchangeRate-API.
- Display converted amounts up to three decimal places.
- Input validation to prevent empty, zero, or negative amounts.
- Error handling for failed API requests.
- Default currency selection (USD to INR).
- Responsive and user-friendly interface.

## 🛠️ Technologies Used

- **HTML5** – Application structure.
- **CSS3** – Styling and layout.
- **JavaScript (ES6+)** – Application logic and DOM manipulation.
- **Fetch API** – Making HTTP requests.
- **ExchangeRate-API** – Retrieving currency exchange rates.
- **REST Countries Flags API** – Displaying country flags.

## 📂 Project Structure

```text
currency-converter/
│
├── index.html
├── style.css
├── currency.js
├── codes.js
└── README.md
```

## ⚙️ How It Works

1. Enter the amount you want to convert.
2. Select the source currency.
3. Select the target currency.
4. Click the Convert button.
5. The application sends a request to ExchangeRate-API.
6. The API returns the exchange rate and converted amount.
7. JavaScript displays the conversion result.

## 🔌 API Integration

This project uses ExchangeRate-API's Pair Conversion endpoint.

Example API endpoint:

```text
https://v6.exchangerate-api.com/v6/API_KEY/pair/USD/INR/100
```

The API response provides:

- `base_code` – Source currency.
- `conversion_rate` – Exchange rate.
- `conversion_result` – Converted amount.
- `result` – Request status.

## 🚀 Run Locally

1. Clone this repository:

```bash
git clone https://github.com/pavan-sharma-2927/currency-converter.git
```

2. Open the project folder in VS Code.

3. Add your ExchangeRate-API key to `currency.js`.

4. Open `index.html` using Live Server.

## 📚 Concepts Practised

- JavaScript DOM Manipulation.
- Event Listeners.
- Async/Await.
- Fetch API.
- Promises.
- Try-Catch-Finally.
- REST API Integration.
- JSON Data Handling.
- Input Validation.
- Dynamic HTML Updates.

## 🔮 Future Improvements

- Add a currency swap button.
- Improve loading animations.
- Add conversion history.
- Improve mobile responsiveness.
- Add better API error messages.

## 👨‍💻 Author

**Pavan Sharma**

CSE Student | Aspiring Software Developer

[GitHub](https://github.com/pavan-sharma-2927)

---

⭐ If you find this project useful, consider giving it a star!