import React from 'react';
import '../../styles/css/selector.scss';
import { Card, Select, Space, Switch } from 'antd';
import CardComponent from '../card/CardComponent';

const options = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'youtube', label: 'Youtube' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'twitter', label: 'Twitter' },
  { value: 'telegram', label: 'Telegram' },
];

const Platform = () => {
  return (
    <CardComponent
      title={"Platform"}
      className={"card1"}
      color={"#1A1F37"}
      height={300}
      content={
        <Space direction="vertical" size={12}>
          <Select
            className="platform-select"
            style={{ width: 300 }}
            dropdownRender={() => (
              <div className="custom-dropdown">
                {options.map((option) => (
                  <div key={option.value} className="platform-select-item">
                    <Switch size="1.5rem" style={{ marginRight: 8 }} />
                    {option.label}
                  </div>
                ))}
              </div>
            )}
            onClick={(e) => e.stopPropagation()} // Prevent dropdown from closing
            getPopupContainer={trigger => trigger.parentNode} // Ensure dropdown stays within card
          />
        </Space>
      }
    />
  );
};

export default Platform;
