import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const ApiLink = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd";
  const [data, setData] = useState([]);
  const [toggle, setToggle] = useState(false);

  const getData = async () => {
    const response = await fetch(ApiLink);
    const jsonData = await response.json();
    setData(jsonData.slice(0, 10));
  }

  useEffect(() => {
    getData();
  }, []);

  const handleToggle = () => {
    setToggle(!toggle);
    const innerT = document.querySelector(".toggleButton");
    const text = innerT.innerText;
    console.log(text);
    const sortedData = [...data].sort((a,b) => {
      return text == "ASC" ? a.current_price - b.current_price : b.current_price - a.current_price
    })
    setData(sortedData);
  }

  return (
    <>
        <div>
          <h1>Crypto Table</h1>
          <button className="toggleButton" onClick={handleToggle}>{toggle ? "ASC" : "DESC"}</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Symbol</th>
              <th>Current Price</th>
              <th>Market Cap</th>
              <th>Price Change Percentage 24h</th>
            </tr>
          </thead>
          <tbody>
            {data.map((coin) => (
              <tr key={coin.id} className={coin.price_change_percentage_24h < 0 ? "red" : "green"}>
                <td>{coin.name}</td>
                <td>{coin.symbol}</td>
                <td>{coin.current_price}</td>
                <td>{coin.market_cap}</td>
                <td>{coin.price_change_percentage_24h}</td>
              </tr>
            ))}
          </tbody>
        </table>
    </>
  )
}

export default App
