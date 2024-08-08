import CardComponent from "../../components/card/CardComponent";
import ReportChart from "../../components/reportchart/ReportChart";
import "../../styles/css/billing.scss";
import calendar from "../../assets/images/Vector.svg";
import GenerationsList from "../../components/list/Generationslist";
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { FaFileAlt } from "react-icons/fa";
import { Button, Input, Modal } from 'antd';
import { SiMastercard } from "react-icons/si";
import Invoices from "../../components/list/Invoices";
import { MdModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import master from '../../assets/images/Mastercard Icon.png'
import Transactions from "../../components/list/transactions";
import CreditCardForm from "../cardDetails/CardDetails";
import { useState } from "react";
import BillingInformation from "../billingInfo/BillingInfo";

const Billing = () => {
    const cardItems = new Array(3).fill(null);
    const [isAddCardModalVisible, setIsAddCardModalVisible] = useState(false);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);

    const showAddCardModal = () => {
      setIsAddCardModalVisible(true);
    };

    const handleAddCardCancel = () => {
      setIsAddCardModalVisible(false);
    };

    const showEditModal = () => {
      setIsEditModalVisible(true);
    };

    const handleEditCancel = () => {
      setIsEditModalVisible(false);
    };

    const reportcard = (
        <div>
            <div className="report">
                {/* <ReportChart /> */}
                <div style={{ 
                    background: 'linear-gradient(126.97deg, rgba(6, 11, 38, 0.74) 28.26%, rgba(26, 31, 55, 0.5) 91.2%)',
                    borderRadius: '20px', 
                    padding: '1rem', 
                    color: 'white', 
                    display: 'flex',
                    flexDirection:'column'
                }}>
                    <p className="avail">Available Credits</p>
                    <p className="number">24124</p>
                </div>
            </div>
            <div>
                <h1 className="rep"> NEWEST</h1>
                <div className="calenCard">
                    <div className="repcardcon">
                        <div className="repicon">
                            <img src={calendar} className="repimg" />  
                        </div>
                        <div className="crbill">
                            <p className="bill">Bill</p>
                            <p className="tody">Today, 16:36</p>
                        </div>
                    </div>
                    <div className="view">
                        <p>-$154.50</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const gencard = (
        <div>
            <Invoices />
        </div>
    );

    const paymentcard = (
        <>
            <div className="payment-heading">
                <h2 className="pay-method">Payment Method</h2>
                <Button className='repdate' onClick={showAddCardModal}>
                    ADD A NEW CARD
                </Button>
            </div>
            <div className="payment-cards">
                <div className="pay-input">
                    <div className="master-c"> 
                        <img src={master} alt="MasterCard" />
                        <p>7812 2139 0823 XXXX</p>
                    </div> 
                    <div> 
                        <MdModeEditOutline onClick={showEditModal} /> 
                    </div>
                </div>
                <div className="pay-input">
                    <div className="master-c"> 
                        VISA
                        <p>7812 2139 0823 XXXX</p>
                    </div> 
                    <div> 
                        <MdModeEditOutline onClick={showEditModal} /> 
                    </div>
                </div>
            </div>

            <Modal
                title=""
                visible={isAddCardModalVisible}
                onCancel={handleAddCardCancel}
                footer={null}
                maskStyle={{ backgroundColor: 'rgba(42, 70, 170, 0.4)' }}
                centered
                className="custom-modal"
            >
                <div className="modal-container">
                    <CreditCardForm />
                </div>
            </Modal>

            <Modal
                title=""
                visible={isEditModalVisible}
                onCancel={handleEditCancel}
                footer={null}
                maskStyle={{ backgroundColor: 'rgba(42, 70, 170, 0.4)' }}
                centered
                className="billing-custom-modal"
            >

                <div className="billing-modal-container">
                    <BillingInformation />
                </div>
            </Modal>
        </>
    );

    const lrsubcard = (
        <div className="sub-container">
            <div className="adikol">
                <h2 className="subcards">Adi Kol</h2>
                <div className="repview">
                    <div className="delete">
                        <MdDelete />DELETE
                    </div>
                    <div className="pdf">
                        <MdModeEditOutline className="pdficon" onClick={showEditModal} />
                        <p>EDIT</p>
                    </div>
                </div>
            </div>
            <div className="bill-info">
                <p>Company Name: HELOS AI</p>
                <p>Email Address: adikol@helos.ai</p>
                <p>EIN Number: FRB1234566</p>
            </div>
        </div>
    );

    const latestRep = (
        <div className="lrcard">
            <div className="lreports">
                <h1 className="lastest">Billing Information</h1>
            </div>
            <div>
                {cardItems.map((_, index) => (
                    <CardComponent
                        key={index}
                        title={""}
                        className={"lrsubcard"}
                        color={"linear-gradient(127.09deg, rgba(24, 29, 60, 0.94) 19.41%, rgba(4, 22, 110, 0.49) 76.65%)"}
                        height={125}
                        content={lrsubcard}
                    />
                ))}
            </div>
        </div>
    );

    const transcard = (
        <div>
            <Transactions />
        </div>
    );

    return (
        <div className="reports-screen">
            <div className="reports-page">
                <div className="left-reports">
                    <div className="drake-reports">
                        <div className="drake">
                            <div className="drake-reports-image-container"></div>
                            <div className="drake-contentimg">
                                <div className="master-card-container">
                                    <p className="dr">HELOS AI</p>
                                    <SiMastercard className="master-card" />
                                </div>
                                <p className="crnumber">7812 2139 0823 XXXX</p>
                                <div className="over">
                                    <p className="valid">VALID THRU <span>5/24</span></p>
                                    <p className="cvv">CVV <span>09X</span></p>
                                </div>
                            </div>
                        </div>
                        <CardComponent
                            title={""}
                            className={"repcard"}
                            color={"linear-gradient(126.97deg, rgba(6, 11, 38, 0.74) 28.26%, rgba(26, 31, 55, 0.5) 91.2%)"}
                            height={240}
                            content={reportcard}
                        />
                    </div>
                    <div className="payment-card">
                        <CardComponent
                            title={""}
                            className={"paycard"}
                            color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
                            height={180}
                            content={paymentcard}
                        />
                    </div>
                    <div className="latest-reports">
                        <CardComponent
                            title={""}
                            className={"gencard"}
                            color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
                            height={500}
                            content={latestRep}
                        />
                    </div>
                </div>

                <div className="right-reports">
                    <CardComponent
                        title={""}
                        className={"gencard"}
                        color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
                        height={440}
                        content={gencard}
                    />
                     <CardComponent
                        title={""}
                        className={"transcard"}
                        color={"linear-gradient(to right, rgba(6, 11, 40, 0.94) 0%, rgba(10, 14, 35, 0.49) 100%)"}
                        height={500}
                        content={transcard}
                    />
                </div>
            </div>
        </div>
    );
};

export default Billing;
