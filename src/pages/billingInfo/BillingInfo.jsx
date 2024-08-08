import { Form, Input, Select, Button } from 'antd';
import '../../styles/css/billinginfo.scss';


const { Option } = Select;

const countries = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'AU', name: 'Australia' },
  { code: 'IN', name: 'India' },
  // Add more countries here
];



const BillingInformation = () => {
    const handleChange = (value) => {
        console.log(`Selected country: ${value}`);
      };
    



  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log('Received values:', values);
  };

 

  return (
    <>
      <div className='billing-card-container'>
        <h1 style={{ color: 'white', fontSize: '18px', fontWeight: '600', paddingLeft:'1rem' }}>
        Billing address
        </h1>
        <Form
          form={form}
          name="credit_card"
          onFinish={onFinish}
          layout="vertical"
          style={{ maxWidth: '300px', margin: '0 auto' }}
        >
        

          <Form.Item
           className='sel-item'
            name="country"
            label="Country"
            // rules={[{ required: true, message: 'Please enter the name on your card!' }]}
          >
             <Select
    
      placeholder="Select a country"
      onChange={handleChange}
    >
      {countries.map((country) => (
        <Option key={country.code} value={country.code}>
          {country.name}
        </Option>
      ))}
    </Select>
          </Form.Item>

          <Form.Item
            name="adress"
            label="Address"
            // rules={[{ required: true, message: 'Please enter your card number!' }]}
          >
            <Input placeholder="Address" />
          </Form.Item>
          <Form.Item
            name="city"
            label="City"
            // rules={[{ required: true, message: 'Please enter your card number!' }]}
          >
            <Input placeholder="Address" />
          </Form.Item>
          <Form.Item
            name="state"
            label="State"
            // rules={[{ required: true, message: 'Please enter your card number!' }]}
          >
            <Input placeholder="Address" />
          </Form.Item>

          <Form.Item
            name="zipCode"
            label="Zip Code"
            // rules={[{ required: true, message: 'Please enter your card\'s security code!' }]}
          >
            <Input placeholder="Code" />
          </Form.Item>
          <h1 style={{ color: 'white', fontSize: '18px', fontWeight: '600',}}>
        Contact Information
        </h1>


        <Form.Item
            name="email"
            label="Email"
            // rules={[{ required: true, message: 'Please enter your card\'s security code!' }]}
          >
            <Input placeholder="Email" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Phone"
            // rules={[{ required: true, message: 'Please enter your card\'s security code!' }]}
          >
            <Input placeholder="Phone" />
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

export default BillingInformation;
