import React, { useState } from 'react';
import { Button, Dropdown, Space, Switch, Menu } from 'antd';
import '../../styles/css/talents.scss'; // Ensure this path is correct

const menuItems = [
  {
    key: '1',
    label: 'Singer',
  },
  {
    key: '2',
    label: 'Actor',
  },
  {
    key: '3',
    label: 'Athlete',
  },
];

const DropDown = ({ prefix }) => {
  const [switchStates, setSwitchStates] = useState(
    menuItems.reduce((acc, item) => ({ ...acc, [item.key]: false }), {})
  );

  const handleSwitchChange = (key, checked) => {
    setSwitchStates(prev => ({ ...prev, [key]: checked }));
  };

  const menu = (
    <Menu
      style={{ width: 200 }}
      items={menuItems.map(item => ({
        key: item.key,
        label: (
          <div className="custom-menu-item">
            <Switch
              checked={switchStates[item.key]}
              onChange={(checked) => handleSwitchChange(item.key, checked)}
              style={{ marginRight: 8 }}
            />
            {item.label}
          </div>
        ),
      }))}
    />
  );

  return (
    <Space direction="vertical">
      <Space wrap>
        <Dropdown
          overlay={menu}
          placement="bottomLeft"
          className='drop'
          arrow
        >
          <Button icon={prefix} className='filter'>
            FILTER
          </Button>
        </Dropdown>
      </Space>
    </Space>
  );
};

export default DropDown;
