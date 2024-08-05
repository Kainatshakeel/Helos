import '../../styles/css/selector.scss';
import '../../styles/css/datepicker.scss';
import { Card, Select, Space, DatePicker, Dropdown } from 'antd';
import CardComponent from '../card/CardComponent';
import moment from 'moment';

const CustomDatePicker = () => {
  const today = moment();
  const yesterday = moment().subtract(1, 'day');

  // Custom dropdown content with DatePicker
  const dropdownContent = (
    <div className="custom-dropdown">
      <DatePicker className="custom-date-picker" />
    </div>
  );

  return (
    <CardComponent
      title={"Platform"}
      className={"card1"}
      color={"#1A1F37"}
      height={400}
      content={
        <Space direction="vertical" size={12}>
          <Dropdown
            overlay={dropdownContent}
            trigger={['click']}
            getPopupContainer={(trigger) => trigger.parentNode} // Ensure dropdown stays within card
          >
            <Select
              className="platform-select"
              style={{ width: 300 }}
              open={false} // Prevent Select's own dropdown from opening
              suffixIcon={<span className="anticon anticon-down"></span>}
              value={`${yesterday.format('YYYY-MM-DD')} - ${today.format('YYYY-MM-DD')}`}
            >
              <Select.Option value="hidden" style={{ display: 'none' }} />
            </Select>
          </Dropdown>
        </Space>
      }
    />
  );
};

export default CustomDatePicker;
