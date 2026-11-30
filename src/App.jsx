import { useState } from "react";
import Button from "./Components/Button";
import { currencyExchange } from "../currency-exchange";
import './App.css';

const CURRENCY = [
    'USD',
    'EUR',
    'JPY',
    'GBP',
    'AUD',
    'CAD',
    'CHF',
    'CNH',
    'HKD',
    'NZD'
]

export default function App() {
    const [inputValue, setInputValue] = useState('');
    const [currencyValueFrom, setCurrencyValueFrom] = useState('USD');
    const [currencyValueTo, setCurrencyValueTo] = useState('NZD');
    const [result, setResult] = useState(null);
    function validation() {
        if (inputValue.trim().length === 0 || isNaN(inputValue) || Number(inputValue) <= 0) {
            return false;
        }
        return true;
    }
    let condition = validation();
    function handleDelete(status) {
        if (status === true) {
            setInputValue('');
            setCurrencyValueFrom('USD');
            setCurrencyValueTo('NZD');
            setResult(null);
        } else {
            return;
        }
    }
    function amountValue(e) {
        setInputValue(e.target.value);
        setResult(null);
    }
    function exchangeFrom(e) {
        setCurrencyValueFrom(e.target.value);
        setResult(null);
    }
    function exchangeTo(e) {
        setCurrencyValueTo(e.target.value);
        setResult(null);
    }
    function handleExchange(currencyFrom, currencyTo, amount, status) {
        if (status === true) {
            setResult(((amount / currencyExchange[currencyFrom]) * currencyExchange[currencyTo]));
        } else {
            return;
        }
    }
    const finalResult = new Intl.NumberFormat("en-US", {
        style: 'currency',
        currency: currencyValueTo
    }).format(result);
    function handleSwap(status) {
        if (status === true) {
            setCurrencyValueFrom(currencyValueTo);
            setCurrencyValueTo(currencyValueFrom);
            setResult(null);
        } else {
            return;
        }
    }
    return (
        <div className="converter">
            <h1>Currency Converter</h1>
            <input type="text" id="amountMoney" placeholder="Enter..." onChange={amountValue} value={inputValue}/>
            <label htmlFor="moneyFrom">From</label>
            <select name="currencyFrom" id="moneyFrom" onChange={exchangeFrom} value={currencyValueFrom}>
                {CURRENCY.map((options) => (
                    <option key={options} value={options}>
                        {options}
                    </option>
                ))}
            </select>
            <Button className="swap-btn" disabled={!condition} mode="danger" onClick={() => handleSwap(condition)}>SWAP</Button>
            <label htmlFor="moneyTo">To</label>
            <select name="currencyTo" id="moneyTo" onChange={exchangeTo} value={currencyValueTo}>
                {CURRENCY.toReversed().map((options) => (
                    <option key={options} value={options}>
                        {options}
                    </option>
                ))}
            </select>
            <Button disabled={!condition} mode="safe" onClick={() => handleExchange(currencyValueFrom, currencyValueTo, inputValue, condition)}>EXCHANGE</Button>
            <Button disabled={!condition} mode="danger" onClick={() => handleDelete(condition)}>AC</Button>
            {result && <div className="result">{finalResult}</div>}
        </div>
    );
}