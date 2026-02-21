import React from "react";
import scss from "./Footer.module.scss";
import qrCode from "../../images/qr-apps.svg";
import { FaVk } from "react-icons/fa6";
import { FaSquareOdnoklassniki } from "react-icons/fa6";
import { BsTelegram } from "react-icons/bs";
import { FaCircleArrowUp } from "react-icons/fa6";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className={scss.footer}>
          <div className={scss.footer_text}>
            <h5>Покупателям</h5>
            <a href="https://www.wildberries.kg/services/voprosy-i-otvety">
              Частые вопросы
            </a>
            <a href="">Юридическая информация \/</a>
          </div>
          <div className={scss.footer_text}>
            <h5>Продавцам и партнёрам</h5>
            <a href="https://seller.wildberries.ru/">Продавать товары</a>
            <a href="https://pvz.wb.ru/">Открыть пункт выдачи</a>
            <a href="https://rent.wildberries.ru/promo/">
              Предложить помещение
            </a>
            <a href="">Развозить грузы \/</a>
            <a href="">Доставлять заказы \/</a>
          </div>
          <div className={scss.footer_text}>
            <h5>Наши проекты</h5>
            <a href="https://guru.wildberries.ru/?utm_source=main_footer">
              WB Guru
            </a>
            <a href="https://www.wildberries.kg/promo/wb-stream">WB Stream</a>
          </div>
          <div className={scss.footer_text}>
            <h5>Компания</h5>
            <a href="https://www.wildberries.kg/services/o-nas">О нас</a>
            <a href="https://www.wildberries.kg/presservice">Пресс‑служба</a>
            <a href="https://www.wildberries.kg/services/kontakty">Контакты</a>
            <a href="https://career.rwb.ru/">Вакансии</a>
            <a href="https://www.wildberries.kg/services/hotline">
              Сообщить о мошенничестве
            </a>
            <a href="https://www.wildberries.kg/services/sotsialnye-seti">
              Социальные сети
            </a>
          </div>
          <img src={qrCode} alt="" />
        </div>
        <div className={scss.lis}>
          <span>© Wildberries 2004–2025. Все права защищены.</span>
          <div className={scss.social_list}>
            <a className={scss.vk} href="https://vk.com/wildberries_shop">
              <FaVk size={35} color="white" />
            </a>
            <a className={scss.odn} href="https://ok.ru/wildberries">
              <FaSquareOdnoklassniki size={35} color="white" />
            </a>
            <a
              className={scss.tg}
              href="https://www.wildberries.kg/services/sotsialnye-seti"
            >
              <BsTelegram size={33} color="white" />
            </a>
          </div>
        </div>
        <FaCircleArrowUp
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={scss.up}
          color=" #903fcdb3"
          cursor="pointer"
          size={40}
        />
      </div>
    </div>
  );
};

export default Footer;
