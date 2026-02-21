import React from "react";
import scss from "./Cards.module.scss";
import firstCard from "../../images/1 (2).webp";
import procent from "../../images/procent.png";
import { AiTwotoneHeart } from "react-icons/ai";
import { FaStar } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import card2 from "../../images/1 (3).webp";
import card3 from "../../images/1 (4).webp";
import card4 from "../../images/1 (5).webp";
import { HiBadgeCheck } from "react-icons/hi";
import { FaThumbsUp } from "react-icons/fa6";
import card5 from "../../images/shina.webp";
import card6 from "../../images/1 (6).webp";
import { RiDiscountPercentFill } from "react-icons/ri";
import card7 from "../../images/1 (7).webp";
import card8 from "../../images/1 (8).webp";
import card9 from "../../images/1 (9).webp";
const Cards = ({ setBasket, basket }) => {
  function checkBasket() {
    let span = document.createElement("span");
    span.textContent = "Товар добавлен в корзину!";
    document.body.append(span);
    span.style.display = "block";
    span.style.position = "fixed";
    span.style.zIndex = "1";
    span.style.top = "0";
    span.style.marginLeft = "680px";
    span.style.marginTop = "20px";
    span.style.backgroundColor = "#00000060";
    span.style.color = "#fff";
    span.style.borderRadius = "20px";
    span.style.padding = "20px";
    span.style.fontFamily = "inter";
    span.style.transition = "opacity 1s ease";
    span.style.opacity = "1";
    setTimeout(() => {
      span.style.opacity = "0";
    }, 2000);
  }

  return (
    <div>
      <div className="container">
        <div className={scss.cards}>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={firstCard} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div>
                <span className={scss.sale}>-72%</span>
                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />
                836 сом<p>3 076 сом</p>
              </span>
              <span className={scss.text}>
                NUTRITION LAB <p> / Хлорофилл...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 4.8 <p>• 12 001 оценка</p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 5 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card2} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div>
                <span className={scss.sale}>-27%</span>
                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill /> 4 641 сом<p>6 381 сом</p>
              </span>
              <span className={scss.text}>
                Кама<p> / ALGA (HK-531) R13 175...</p>
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 4.9 <p>• 2 039 оценок</p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 7 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card3} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div className={scss.classes}>
                <span className={scss.sale}>-83%</span>
                <span className={scss.class}>
                  <FaThumbsUp size={18} color="#FFFFFF" /> ХОРОШАЯ ЦЕНА
                </span>
                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />5 536 сом<p>6 134 сом</p>
              </span>
              <span className={scss.text}>
                <HiBadgeCheck size={20} color="rgba(64, 64, 246, 1)" /> Boroks
                <p> / Робот мойщик окон...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 4.8 <p>• 4 177 оценок</p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 5 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card4} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div className={scss.classes}>
                <span className={scss.sale}>-21%</span>
                <span className={scss.class}>
                  <FaThumbsUp size={18} color="#FFFFFF" /> ХОРОШАЯ ЦЕНА
                </span>
                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />
                12 762 сом<p>16 206 сом</p>
              </span>
              <span className={scss.text}>
                Xiaomi <p> / Смартфон REDMI 15...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 4.9 <p>• 215 оценок</p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 6 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card5} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div>
                <span className={scss.sale}>-63%</span>

                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />5 488 сом<p>15 219 сом</p>
              </span>
              <span className={scss.text}>
                Кама <p> / Шины 175 70 R13 HK-5...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orang" /> 4.9 <p>• 1 331 оценка</p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 14 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card6} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div>
                <span className={scss.sale}>-54%</span>

                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />1 182 сом<p>2 570 сом</p>
              </span>
              <span className={scss.text}>
                <HiBadgeCheck size={20} color="rgba(64, 64, 246, 1)" /> Permegi{" "}
                <p> / Диффузор для до...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 4.8 <p>• 2 151 оценка</p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 12 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card7} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div>
                <span className={scss.sale}>-54%</span>

                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />1 182 сом<p>2 570 сом</p>
              </span>
              <span className={scss.text}>
                <HiBadgeCheck size={20} color="rgba(64, 64, 246, 1)" /> MIA
                коллаген порошок <p> / Колла...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 4,9 <p> 5 383 оценки </p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 12 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card8} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div>
                <span className={scss.sale}>-18%</span>

                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />1 182 сом<p>2 570 сом</p>
              </span>
              <span className={scss.text}>
                <HiBadgeCheck size={20} color="rgba(64, 64, 246, 1)" />
                Redmi<p> / 15 Midnight Black 6G...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 5 <p> • 1 оценка </p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 13 января
              </button>
            </div>
          </div>
          <div className={scss.card}>
            <div className={scss.like}>
              <img src={card9} alt="" />
              <button>
                <AiTwotoneHeart size={30} color="rgba(255, 255, 255, 0.4)" />
              </button>
              <div>
                <span className={scss.sale}>-18%</span>

                <span className={scss.gr}>НГ НА ВБ</span>
              </div>
            </div>
            <div className={scss.card_text}>
              <span className={scss.procent}>
                <RiDiscountPercentFill />1 182 сом<p>2 570 сом</p>
              </span>
              <span className={scss.text}>
                <HiBadgeCheck size={20} color="rgba(64, 64, 246, 1)" />
                Redmi<p> / 15 Midnight Black 6G...</p>{" "}
              </span>
              <span className={scss.otzyv}>
                <FaStar color="orange" /> 5 <p> • 1 оценка </p>
              </span>
              <button
                onClick={() => {
                  checkBasket();
                  setBasket(basket + 1);
                }}
              >
                <FaShoppingCart color="white" /> 13 января
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
