import { Form, Input, InputNumber, Popconfirm, Table, Typography } from 'antd';
import { useState } from 'react';
import { Button } from 'antd';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import '../../styles/css/talents.scss'
const originData = [];
for (let i = 0; i < 100; i++) {
  originData.push({
    key: i.toString(),
    name: `Edward ${i}`,
    category: 'Singer',
    subCategory: 'Pop', // Adding subCategory
    status: i % 2 === 0 ? 'Active' : 'Inactive', // Setting status to 'Active' or 'Inactive'
    reports: 203,
    email: `edward${i}@example.com`,
    image: `https://via.placeholder.com/40`, // Placeholder image URL
  });
}



const EditableCell = ({
  editing,
  dataIndex,
  title,
  inputType,
  record,
  index,
  children,
  ...restProps
}) => {
  const inputNode = inputType === 'number' ? <InputNumber /> : <Input />;
  return (
    <td {...restProps}>
      {editing ? (
        <Form.Item
          name={dataIndex}
          style={{
            margin: 0,
          }}
          rules={[
            {
              required: dataIndex !== 'image',
              message: `Please Input ${title}!`,
            },
          ]}
        >
          {inputNode}
        </Form.Item>
      ) : (
        children
      )}
    </td>
  );
};

const TalentTable = () => {
  const [form] = Form.useForm();
  const [data, setData] = useState(originData);
  const [editingKey, setEditingKey] = useState('');

  const isEditing = (record) => record.key === editingKey;

  const edit = (record) => {
    form.setFieldsValue({
      name: '',
      category: '',
      subCategory: '',
      status: '',
      reports: '',
      email: '',
      image: '',
      ...record,
    });
    setEditingKey(record.key);
  };

  const cancel = () => {
    setEditingKey('');
  };

  const save = async (key) => {
    try {
      const row = await form.validateFields();
      const newData = [...data];
      const index = newData.findIndex((item) => key === item.key);

      if (index > -1) {
        const item = newData[index];
        newData.splice(index, 1, {
          ...item,
          ...row,
        });
        setData(newData);
        setEditingKey('');
      } else {
        newData.push(row);
        setData(newData);
        setEditingKey('');
      }
    } catch (errInfo) {
      console.log('Validate Failed:', errInfo);
    }
  };

  const toggleStatus = (key) => {
    const newData = data.map((item) => {
      if (item.key === key) {
        return { ...item, status: item.status === 'Active' ? 'Inactive' : 'Active' };
      }
      return item;
    });
    setData(newData);
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      width: '40%',
      editable: true,
      render: (_, record) => (
        <div className='table-image'>
          <img src={record.image} alt={record.name} style={{ width: 40, height: 40, marginRight: 8 , borderRadius:'15px'}} />
          <div><div>{record.name}</div>
          <div style={{color:'rgba(160, 174, 192, 1)'}}>{record.email}</div></div>
        </div>
      ),
    },
    {
      title: 'CATEGORY',
      dataIndex: 'category',
      width: '15%',
      editable: true,
      render: (text, record) => (
        <div>
          <div style={{ fontSize:'14px', fontWeight:'600', fontFamily:'Inter'}}>{text}</div>
          <div style={{ color: 'rgba(160, 174, 192, 1)', }}>{record.subCategory}</div>
        </div>
      ),
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      width: '15%',
      editable: true,
      align: 'center',
      render: (_, record) => (
        <Button
          type="primary"
          shape="default"
          // icon={record.status === 'Active' ? <CheckOutlined /> : <CloseOutlined />}
          onClick={() => toggleStatus(record.key)}
          style={{ borderRadius:'12px', backgroundColor: record.status === 'Active' ? 'rgba(1, 181, 116, 1)' : 'inherit', borderColor: record.status === 'Active' ? 'rgba(1, 181, 116, 1)' : 'white' }}
        >
          {record.status}
        </Button>
      ),
    },
    {
      title: 'TOTAL REPORTS',
      dataIndex: 'reports',
      width: '15%',
      editable: true,
      align: 'center',
    },
    {
      title: '',
      dataIndex: 'operation',
      align: 'center',
      render: (_, record) => {
        const editable = isEditing(record);
        return editable ? (
          <span>
            <Typography.Link
              onClick={() => save(record.key)}
              style={{
                marginRight: 8,
                
              }}
            >
              Save
            </Typography.Link>
            <Popconfirm title="Sure to cancel?" onConfirm={cancel}>
              <a>Cancel</a>
            </Popconfirm>
          </span>
        ) : (
          <Typography.Link disabled={editingKey !== ''} onClick={() => edit(record)} style={{ color:'rgba(160, 174, 192, 1)' , fontSize:'14px', fontWeight:'400'}}>
            Edit
          </Typography.Link>
        );
      },
    },
  ];

  const mergedColumns = columns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        inputType: col.dataIndex === 'reports' ? 'number' : 'text',
        dataIndex: col.dataIndex,
        title: col.title,
        editing: isEditing(record),
      }),
    };
  });

  return (
    <Form form={form} component={false}>
      <Table
        components={{
          body: {
            cell: EditableCell,
          },
        }}
        bordered
        dataSource={data}
        columns={mergedColumns}
        rowClassName="editable-row"
        pagination={{
          onChange: cancel,
        }}
      />
    </Form>
  );
};

export default TalentTable;