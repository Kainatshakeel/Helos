import '../../styles/css/selector.scss';
import '../../styles/css/datepicker.scss';
import { DatePicker, Button } from 'antd';
import moment from 'moment';
import { useState } from 'react';

const CustomDatePicker = ({ onClose, onDateChange }) => {
  const [selectedDate, setSelectedDate] = useState(moment());

  const onChange = (date) => {
    setSelectedDate(date);
    onDateChange(date);
  };

  return (
    <div className="custom-date-picker-modal">
      <div className="custom-date-picker-content">
        <DatePicker
          fullscreen={false}
          onChange={onChange}
          value={selectedDate}
          className="custom-date-picker"
        />
        <div className="custom-date-picker-footer">
          <Button onClick={onClose} className="canceled">Cancel</Button>
          <Button type="primary" onClick={onClose} className="choose-date">Choose Date</Button>
        </div>
      </div>
    </div>
  );
};

export default CustomDatePicker;
