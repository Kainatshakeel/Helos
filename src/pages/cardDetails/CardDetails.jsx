import { Form, Input, Select, Button } from 'antd';
import '../../styles/css/addCard.scss';
import Mastercard from'../../assets/images/Mastercard.png'
import Visa from '../../assets/images/Visa.png'
import Express from '../../assets/images/American Express.png'
import Discover from'../../assets/images/Discover.png'
const { Option } = Select;

const CreditCardForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log('Received values:', values);
  };

  const months = Array.from({ length: 12 }, (_, i) => i + 1).map((month) => ({
    value: month < 10 ? `0${month}` : month,
    label: month < 10 ? `0${month}` : month,
  }));

  const years = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map((year) => ({
    value: year,
    label: year,
  }));

  return (
    <>
      <div className='credit-card-container'>
        <h1 style={{ color: 'white', textAlign: 'center', fontSize: '18px', fontWeight: '600' }}>
          Credit Card Details
        </h1>
        <Form
          form={form}
          name="credit_card"
          onFinish={onFinish}
          layout="vertical"
          style={{ maxWidth: '300px', margin: '0 auto' }}
        >
          <Form.Item>
            <div className='payment'>
              <p className='pay'>Payment Method</p>
<div className='pays-method'> <img src={Mastercard}/><img src={Visa}/><img src={Express}/><img src={Discover}/></div>
            </div>
          </Form.Item>

          <Form.Item
            name="nameOnCard"
            label="Name on Card"
            // rules={[{ required: true, message: 'Please enter the name on your card!' }]}
          >
            <Input placeholder="Name on Card" />
          </Form.Item>

          <Form.Item
            name="cardNumber"
            label="Card Number"
            // rules={[{ required: true, message: 'Please enter your card number!' }]}
          >
            <Input placeholder="0000 0000 0000 0000" />
          </Form.Item>

          <Form.Item
           className='sel-item'
            label="Card expirstion"
           
          >

            <div style={{ display: 'flex', gap: '8px' }}>
              <Form.Item
            
                name="cardExpiryMonth"
                noStyle
                >
                <Select placeholder="Month" style={{ width: '120px' }}>
                  {months.map(({ value, label }) => (
                    <Option key={value} value={value}>{label}</Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item
             
                name="cardExpiryYear"
                noStyle
               
              >
                <Select placeholder="Year" style={{ width: '120px' }}>
                  {years.map(({ value, label }) => (
                    <Option key={value} value={value}>{label}</Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
          </Form.Item>

          <Form.Item
            name="cardSecurityCode"
            label="Card Security Code"
            // rules={[{ required: true, message: 'Please enter your card\'s security code!' }]}
          >
            <Input placeholder="Code" />
          </Form.Item>

          <Form.Item>
            <Button className='sub' >
             Update 
            </Button>
          </Form.Item>
        </Form>
      </div>
    </>
  );
};

export default CreditCardForm;
