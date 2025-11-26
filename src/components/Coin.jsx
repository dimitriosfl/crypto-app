
export default function Coin({ name, price, icon, symbol, })
{
    return (
        <div className="coin">
            <h1>Name: {name}</h1>
            <img src={icon} alt="Coin Icon" />
            <h1>Price: {price}</h1>
            <h1>Symbol: {symbol}</h1>
        </div>
    )
}