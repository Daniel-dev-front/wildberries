import React, { useState } from "react";
import scss from "./Count.module.scss";
import basketImg from "../../images/basketImg.png";
import galochkaImg from "../../images/galochka.png";
import { LuTrash } from "react-icons/lu";

// import { CiHeart } from "react-icons/ci";
// import { AiOutlineDelete } from "react-icons/ai";
const Count = ({ setBasket, basket, openLogin }) => {
  const [count, setCount] = useState(1);
  const [price, setPrice] = useState(1200);
  const [sale, setSale] = useState(1740);
  const [stPrice, setStart] = useState(2936);
  return (
    <div>
      <div className="container">
        <div className={scss.baskets}>
          <div className={scss.basket}>
            <h2>Корзина</h2>
            <p>{count} товара</p>
            <div className={scss.basket_card}>
              <img src={basketImg} alt="" />
              <div className={scss.basket_text}>
                <h4>Хлорофилл жидкий пищевой питьевой 500 мл - 30 порц</h4>
                <p>500 мл</p>
                <p>15 января</p>
                <button className={scss.delet}>
                  <LuTrash size={15} color="gray" />
                </button>
              </div>
              {/* <img src={CiHeart} alt="" />
              <img src={AiOutlineDelete} alt="" /> */}
              <div className={scss.add}>
                <button
                  onClick={() => {
                    setCount(count > 1 ? count - 1 : 1);
                    setPrice(price > 1200 ? price - 1200 : 1200);
                    setStart(stPrice > 2936 ? stPrice - 2936 : 2936);
                    setSale(sale > 1740 ? sale - 1740 : 1740);
                    setBasket(basket > 2 ? basket - 1 : 1);
                  }}
                >
                  -
                </button>
                <p>{count}</p>
                <button
                  onClick={() => {
                    setCount(count + 1);
                    setPrice(price + 1200);
                    setSale(sale + 1740);
                    setStart(stPrice + 2936);
                    setBasket(basket + 1);
                  }}
                >
                  +
                </button>
              </div>
              <div className={scss.total}>
                <p>{price} сом</p>
                <p className={scss.tot}>{stPrice} сом</p>
              </div>
            </div>
          </div>
          <div className={scss.total_order}>
            <h4>Выбрать адрес доставки</h4>
            <div className={scss.total_text}>
              <div>
                <p>Товары, {count} шт.</p>
                <p>{stPrice} сом</p>
              </div>
              <div>
                <p>Моя скидка</p>
                <p>-{sale} сом</p>
              </div>
              <div>
                <h3>Итого</h3>
                <h3>{price} сом</h3>
              </div>
              <button onClick={openLogin}>Заказать</button>
              <div className={scss.p_text}>
                <img src={galochkaImg} alt="" />
                <p>
                  Соглашаюсь с {""}
                  <a
                    href="https://legal.wildberries.kg/consumers-offer/country/kg/lang/ru/"
                    className={scss.sp}
                  >
                    правилами пользования торговой площадкой
                  </a>
                  {""} и{" "}
                  <a
                    href="https://www.wildberries.kg/services/kak-vernut-tovar-i-dengi"
                    className={scss.sp}
                  >
                    {" "}
                    возврата
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={scss.dostavka}>
          <div className={scss.dostavka_card}>
            <h4>Способ доставки</h4>
            <p>выбрать адрес доставки</p>
          </div>
          <div className={scss.block}>
            <div className={scss.dostavka_card2}>
              <h4>Способ оплаты </h4>
              <p>
                <span>войти или зарегистрироваться, </span>чтобы выбрать способ
                <br />
                оплаты
              </p>
            </div>

            <div className={scss.dostavka_card2}>
              <h4>Мои данные </h4>
              <p>
                <span>войти или зарегистрироваться,</span> чтобы оформить заказ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Count;
