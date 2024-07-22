
import { Card } from 'antd';

const CardComponent = ({ title, color, content, className }) => {
  return (
    <div className={className}>
      <Card
        title={title}
        bordered={false}
        style={{
          backgroundColor: color,
        }}
      >
        {content}
      </Card>
    </div>
  );
}

export default CardComponent;
