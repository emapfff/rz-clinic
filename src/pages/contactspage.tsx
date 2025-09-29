import Header from "../components/header";
import {Footer} from "../components/footer";
import "../styles/contacts-page.css";
import Call from "../vectors/call.svg";
import Mail from "../vectors/mail.svg";
import Alias from "../vectors/insta.svg";
import Pin from "../vectors/pin.svg";
import YandexMap from "../components/YandexMap";
import {useEffect} from "react";
import {MobileButtonBack} from "../components/mobile-button-back";
import DownloadPdfButton from "../components/addPDF";

export const Contactspage = () => {
    useEffect(() => {
        window.scrollTo(0, 0); // Прокрутка наверх
    }, []);

    return (
        <>
            <Header/>
            <MobileButtonBack/>

            <div className="bg-img">
                <div className="contacts-intro-screen">
                    <div className="textframe">
                        Контакты
                    </div>

                    <div className="secondary">
                        Правила записи: написать, позвонить на рабочий номер, 
                        сказать в какой день и время хотите прийти, администратор 
                        предложит свободные окошки и запишет на прием!
                    </div>
                </div>

                <div className="contacts-next">
                    <div className="contacts-text-block">
                        <ul>
                            <li className="contacts-list">
                                <div>
                                    График работы:
                                </div>
                                <p>
                                   с 9:00 до 19:00, каждый день, без выходных
                                </p>
                            </li>
                            <li className="contacts-list">
                                <div>
                                    <img src={Call} alt=""/> Телефон:
                                </div>
                                <p>
                                    <a href="tel:+79270771900">+7 (927) 077-19-00</a> {/* Ссылка для телефона */}
                                </p>
                            </li>
                            <li className="contacts-list">
                                <div>
                                    <img src={Mail} alt=""/> Mail:
                                </div>
                                <p>
                                    <a href="mailto:r.z.clinic@mail.ru">r.z.clinic@mail.ru</a> {/* Ссылка для почты */}
                                </p>
                            </li>
                            <li className="contacts-list">
                                <div>
                                    <img src={Alias} alt=""/> Instagram: <span>(запрещённая в РФ соцсеть компании Meta)</span>
                                </div>
                                <p>
                                    <a href="https://instagram.com/rz_clinic30" target="_blank"
                                       rel="noopener noreferrer">@rz_clinic30</a> {/* Ссылка на Instagram */}
                                </p>
                            </li>
                            <li className="contacts-list">
                                <div>
                                    <img src={Pin} alt=""/> Адрес:
                                </div>
                                <p>г. Астрахань, Улица Савушкина, 27</p>
                            </li>
                        </ul>
                    </div>

                    <YandexMap/>
                </div>

                <div className="documentsHandle">
                    <h3 style={{color: "#b191e0ff"}}>Документы</h3>
                    <DownloadPdfButton link="/price.pdf" name="прайс.pdf"/>
                    <DownloadPdfButton link="/ustav.pdf" name="устав.pdf"/>
                    <DownloadPdfButton link="/vipiska.pdf" name="выписка.pdf"/>
                    <DownloadPdfButton link="/uved.pdf" name="Уведомление_о_получении_сертификата_ЭП_0193fea5-db0e-433a-932f-2f4ecabac6b7.pdf"/>
                </div>
            </div>
            <Footer/>
        </>
    );
}
