import React, { useState } from "react";
import scss from "./Login.module.scss";
import { CircleFlagLanguage } from "react-circle-flags";
import { IoMdCheckmark } from "react-icons/io";
const Login = ({ close, newUser }) => {
  const [phone, setPhone] = useState("");
  const [value, setValue] = useState("");

  const codeClick = () => {
    const newNum = {
      user: value,
      data: new Date(),
      id: Date.now(),
    };
    newUser(newNum);
    setValue("");
  };
  function checkCode() {
    let span = document.createElement("span");
    span.textContent = "Код скоро поступить на ваш номер!";
    document.body.append(span);
    span.style.display = "block";
    span.style.position = "fixed";
    span.style.zIndex = "1";
    span.style.top = "0";
    span.style.marginLeft = "680px";
    span.style.marginTop = "20px";
    span.style.backgroundColor = "#00000060";
    span.style.color = "#FFFFFF";
    span.style.borderRadius = "20px";
    span.style.padding = "20px";
    span.style.fontFamily = "inter";
    span.style.fontStyle = "bold";
    span.style.fontSize = "18px";
    span.style.transition = "opacity 1s ease";
    span.style.opacity = "1";
    setTimeout(() => {
      span.style.opacity = "0";
    }, 2000);
  }

  return (
    <div>
      <div id="log" className={scss.log}>
        <div id="login" className={scss.login}>
          <button className={scss.iks}>
            <span className={scss.first_line} onClick={close}></span>
            <span className={scss.second_line} onClick={close}></span>
          </button>
          <h2>Войти или создать профиль</h2>
          <div>
            <CircleFlagLanguage
              className={scss.lang}
              languageCode="ky"
              height="15"
              width="15"
            />
            <input
              type="number"
              onChange={(e) => setValue(e.target.value)}
              maxLength="16"
              placeholder="+996 000 00-00-00"
            />
          </div>
          <button
            onClick={() => {
              codeClick();
              close();
              checkCode();
            }}
            className={scss.code}
          >
            Получить код
          </button>
          <div className={scss.text}>
            <IoMdCheckmark className={scss.kg} size={24} color="#ae58ef" />
            <p>
              Соглашаюсь {""}
              <a
                href="https://legal.wildberries.kg/consumers-offer/country/kg/lang/ru/"
                className={scss.sp}
              >
                с правилами пользования <br /> торговой площадкой
              </a>
              {""} и{" "}
              <a
                href="https://www.wildberries.kg/services/kak-vernut-tovar-i-dengi"
                className={scss.sp}
              >
                {" "}
                возврата. {""} <br />
              </a>
              <a className={scss.sp} href="">
                Политика конфиденциальности
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
