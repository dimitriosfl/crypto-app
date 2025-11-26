import './App.css'
import { useEffect, useState } from 'react'
import Axios from "axios"
import Coin from './components/Coin';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

function App()
{
  const [listOfCoins, setListOfCoins] = useState([]);
  const [searchWord, setSearchWord] = useState("");

  useEffect(() =>
  {
    Axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=eur&order=market_cap_desc&sparkline=false")
      .then((response) =>
      {
        setListOfCoins(response.data);
      })
      .catch((error) =>
      {
        console.error("Error fetching data:", error);
      });
  }, [])

  const filteredCoin = listOfCoins.filter((coin) =>
  {
    return coin.name.toLowerCase().includes(searchWord.toLowerCase());
  });

  return (
    <div className='App'>
      <div className='cryptoHeader'>
        <h1>Basic Crypto Info</h1>
        <div className='header-search'>
          <input
            type="text"
            placeholder='search for a coin'
            value={searchWord}
            onChange={(event) => { setSearchWord(event.target.value) }}
          />
        </div>
        <div className='header-icons'>
          <a href="https://github.com/dimitriosfl" target="_blank" rel="noopener noreferrer">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/dimitriosfl/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={24} />
          </a>
        </div>
      </div>
      <div className='cryptoDisplay'>
        {
          filteredCoin.map((coin) => (
            <Coin
              key={coin.id}
              name={coin.name}
              icon={coin.image}
              price={"€ " + coin.current_price}
              symbol={coin.symbol}
            />
          ))
        }
      </div>
    </div>
  )
}

export default App
