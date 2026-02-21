import React, { createElement, useState } from "react";
import scss from "./Header.module.scss";
import logoWb from "../../images/logoWb.webp";
import { PiMapPinFill } from "react-icons/pi";
import { CircleFlagLanguage } from "react-circle-flags";
import { MdLocationOn } from "react-icons/md";
import { BiSolidUser } from "react-icons/bi";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
const Header = ({ openLogin, basket }) => {
  // function checkAcc() {
  //   let div = document.createElement("div");
  //   let title = document.createElement("h5");
  //   let inp = document.createElement("input");
  //   let btn = document.createElement("button");
  //   let correct = document.createElement("span");
  //   inp.classList.add("check_acc");
  //   div.style.display = "flex";
  //   div.style.alignItems = "center";
  //   div.style.flexDirection = "column";
  //   div.style.gap = "40px";
  //   div.style.width = "430px";
  //   div.style.height = "380px";
  //   div.style.backgroundColor = "#FFF";
  //   div.style.padding = "40px";
  //   div.style.position = "fixed";
  //   div.style.top = "280px";
  //   div.style.marginLeft = "590px";
  //   div.style.borderRadius = "30px";
  //   div.style.zIndex = "1";
  //   title.textContent = "Войти или создать профиль";
  //   title.style.color = "#000000";
  //   title.style.fontFamily = "inter";
  //   title.style.fontWeight = "700";
  //   title.style.fontSize = "24px";
  //   title.style.color = "#000000";
  //   inp.placeholder = "+996 000 00-00-00";
  //   inp.type = "number";
  //   inp.maxLength = "9";
  //   inp.style.width = "330px";
  //   inp.style.height = "55px";
  //   inp.style.borderRadius = "15px";
  //   inp.style.border = "none";
  //   inp.style.backgroundColor = "#00000020";
  //   inp.style.padding = "20px";
  //   inp.value = +996;
  //   btn.style.width = "330px";
  //   btn.style.height = "55px";
  //   btn.style.backgroundColor = "#ae58ef";
  //   btn.style.borderRadius = "15px";
  //   btn.style.border = "none";
  //   btn.style.border = "none";
  //   btn.style.cursor = "pointer";
  //   btn.style.justifyContent = "center";
  //   btn.style.alignItems = "center";
  //   btn.textContent = "Получить код";
  //   btn.style.color = "#FFF";
  //   btn.style.fontFamily = "inter";
  //   btn.style.fontWeight = "600";
  //   btn.style.fontSize = "16px";
  //   div.append(title, inp, btn, correct);
  //   document.body.prepend(div);
  // }
  return (
    <div>
      <div id="header">
        <div className={scss.nav}>
          <span className={scss.map}>
            <a href="/besplatnaya-dostavka">
              <PiMapPinFill size={18} color="rgba(222, 164, 222, 0.51)" />{" "}
              Бишкек
            </a>
          </span>
          <nav className={scss.select}>
            <a href="https://www.wildberries.kg/wbrands">Бренды</a>
            <select name="bussines" id="">
              <option value="for bussines" hidden>
                Для бизнеса
              </option>
              <option value="sales">Стать продавцом</option>
              <option value="open">Открыть пункт выдачи</option>
              <option value="from china">Оптом из Китая</option>
            </select>
            <a href="https://career.rwb.ru/">Работа в WB</a>
          </nav>
          <button className={scss.language}>
            <CircleFlagLanguage languageCode="ky" height="15" width="15" /> KGS
          </button>
        </div>
        <span className={scss.bas}>{basket}</span>
        <div className={scss.search}>
          <a href="http://localhost:3000/">
            <img src={logoWb} width={230} height={67} alt="" />
          </a>
          <button className={scss.burger}>
            <span className={scss.line_top}></span>
            <span className={scss.line_bt}></span>
            <span className={scss.line_bt}></span>
          </button>
          <input type="text" placeholder="Найти на Wildberries" name="search" />
          <div className={scss.data}>
            <div>
              <NavLink className={scss.navi} to={"/besplatnaya-dostavka"}>
                <MdLocationOn color="#FFFFFF" size={30} />
                <p className={scss.dat}>Адреса</p>
              </NavLink>
            </div>
            <div>
              {/* <NavLink className={scss.navi} to={"/login"}> */}
              <BiSolidUser color="#FFFFFF" size={30} />
              <button onClick={openLogin} className={scss.dat}>
                Войти
              </button>
              {/* </NavLink> */}
            </div>
            <div className={scss.nave}>
              <NavLink className={scss.navi} to={"/basket"}>
                <FaShoppingCart color="#FFFFFF" size={30} />
                <p className={scss.dat}>Корзина </p>
              </NavLink>
            </div>
          </div>
        </div>
        {/* {checkAcc()} */}
      </div>
    </div>
  );
};

export default Header;
