# Currency Converter

A simple currency converter built with React. Enter an amount, choose the source and target currencies, then click a button to see the converted result.

## Features

- Enter the amount of money to convert.
- Choose the source currency (From) and the target currency (To) from a list of 10 currencies: USD, EUR, JPY, GBP, AUD, CAD, CHF, CNH, HKD, NZD.
- **EXCHANGE** button: calculates and displays the result, formatted as currency of the target currency (with the currency symbol and thousands separators).
- **SWAP** button: swaps the source and target currencies.
- **AC** button: resets everything to its initial state (clears the amount, sets the two dropdowns back to the defaults USD and NZD, and clears the result).
- The previous result is hidden automatically whenever the amount or a currency changes, so an outdated result is never shown.

## Input Validation

The amount is considered valid only when it:

1. Is not empty (and not just whitespace).
2. Is a number.
3. Is greater than 0.

If the amount is invalid, all three buttons (SWAP, EXCHANGE, AC) are disabled.

## How the Conversion Works

Exchange rate data comes from the `currency-exchange` file, where each currency has a rate relative to the same common base. The result is calculated in two steps:

1. Divide the amount by the rate of the source currency to convert it to the common base.
2. Multiply by the rate of the target currency.

## Related Files

- `App.jsx`: the main component, containing the whole interface and the converter logic.
- `Components/Button`: a shared button component that accepts the props `mode` (for example `safe` or `danger`), `disabled`, `onClick` and `className`.
- `currency-exchange`: the exchange rate data for the currencies.
- `App.css`: styling for the interface.

## Technologies

- React (using `useState` for state management)
- `Intl.NumberFormat` for currency formatting

## Running the Project

Install the dependencies with the project's package manager, then start the development server according to the existing setup (for example, `npm install` followed by `npm run dev` if the project uses Vite).
