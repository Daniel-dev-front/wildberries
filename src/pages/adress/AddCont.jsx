import React from "react";
import scss from "./AddCont.module.scss";
import { NavLink } from "react-router-dom";
import { BsBoxSeam } from "react-icons/bs";
import { TbRefresh } from "react-icons/tb";
import { FaBoxOpen } from "react-icons/fa";
import drone from "../../images/service-delivery-drone.png";
import { YMaps, Map, Placemark, Clusterer } from "react-yandex-maps";
import { FaStar } from "react-icons/fa";

const AddCont = () => {
  const points = [
    {
      coords: [42.8746, 74.6122],
      address: "Бишкек, Улица М. Фрунзе 4б",
      dis: "5 Пункт выдачи Бесплатно",
    },
    {
      coords: [42.8742, 74.605],
      address: "Бишкек, Улица Бурана 98",
      dis: "5 Пункт выдачи Бесплатно",
    },
    {
      coords: [42.771389, 74.646667],
      address: "село Беш-Кюнгёй, Улица Туйдона Моллобаева 41",
      dis: "5 Пункт выдачи Бесплатно",
    },
    {
      coords: [42.82408, 74.62389],
      address: "Бишкек, Улица Черёмушки 6а",
      dis: "5 Пункт выдачи Бесплатно",
    },
    {
      coords: [42.8524, 74.5562],
      address: "Бишкек, Улица Гагарина 139в",
      dis: "5 Пункт выдачи Бесплатно",
    },
    {
      coords: [42.843865, 74.544071],
      address: "Бишкек, Улица Чортекова 228/3",
      dis: "5 Пункт выдачи Бесплатно",
    },
    {
      coords: [42.844009, 74.532887],
      address: "село Селекционное, улица Ынтымак 47А",
      dis: "5 Пункт выдачи Бесплатно",
    },
    {
      coords: [42.881195, 74.583695],
      address: "Бишкек, улица Шевченко 125",
      dis: "5 Пункт выдачи Бесплатно",
    },
  ];
  function uslov() {
    let main = document.querySelector("#main");
    main.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <div>
      <div className="container">
        <div className={scss.nav}>
          <NavLink className={scss.navi}>Доставка</NavLink>
        </div>
        <h1>Доставка</h1>
        <div className={scss.add_cont}>
          <div className={scss.add_content}>
            <h2>Быстро доставим любой Ваш заказ по всей Киргизии</h2>
            <div className={scss.second_cont}>
              <BsBoxSeam color="#FFF" size={42} />
              <span>Бесплатная доставка. В большинстве населённых пунктов</span>
              <TbRefresh color="#FFF" size={42} />
              <span>Доставка круглый год по всей Киргизии</span>
              <img
                className={scss.open_box}
                src="https://static-basket-01.wbcontent.net/vol2/site/i/v3/service-delivery/service-delivery-advantage-return.png"
                alt=""
              />
              <span>Возврат товара при примерке</span>
            </div>
            <button onClick={uslov} className={scss.rules}>
              Узнать условия
            </button>
          </div>
          <img src={drone} alt="" />
        </div>
      </div>
      <div className="container">
        <div className={scss.num}>
          <h2>92 040</h2>
          <p>пунктов выдачи</p>
        </div>
        <h2 className={scss.h2}>Информация о доставке и пунктах выдачи</h2>
        <div id="main" className={scss.main}>
          <div className={scss.list}>
            <h3>Пункты выдачи</h3>
            {points.map((p, i) => (
              <div className={scss.add_text} key={i}>
                <h4>{p.address}</h4>
                <p>
                  <FaStar color="orange" />
                  {p.dis}
                </p>
              </div>
            ))}
          </div>

          <YMaps>
            <Map
              defaultState={{ center: [42.8746, 74.6122], zoom: 15 }}
              width="70%"
              height="500px"
            >
              {points.map((p, i) => (
                <Placemark
                  key={i}
                  geometry={p.coords}
                  properties={{
                    iconContent: i + 1,
                  }}
                  options={{
                    preset: "islands#blueCircleIcon", // или red/green etc.
                  }}
                />
              ))}
            </Map>
          </YMaps>
        </div>
      </div>
    </div>
  );
};
export default AddCont;
