import { Table, Progress } from 'antd';

const columns = [
  {
    title: 'TALENT',
    dataIndex: 'talent',
    key: 'talent',
    align:'start',
    render: (text, record) => (
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src={record.picture}
          alt={text}
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            marginRight: 10,
          }}
        />
        <a>{text}</a>
      </div>
    ),
  },
  {
    title: 'DATE',
    dataIndex: 'date',
    key: 'date',
    align:'center'
  },
  {
    title: 'PLATFORMS',
    dataIndex: 'platforms',
    key: 'platforms',
     align:'center'
  },
  {
    title: 'COMPLETION',
    key: 'completion',
    dataIndex: 'completion',
    render: (completion) => (
      <div
        style={{
          width: 90,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <span style={{ marginBottom: 1}}>{completion}%</span>
        <Progress
          percent={completion}
          size="small"
          status="active"
          strokeColor="rgba(22, 129, 255, 1)"
          trailColor="rgba(45, 46, 95, 1)"
          showInfo={false}
        />
      </div>
    ),
  },
];

const data = [
  {
    key: '1',
    talent: 'Gal Namaan',
    picture: 'https://via.placeholder.com/30',
    date: '2024/07/29',
    platforms: 'Instagram',
    completion: 50,
  },
  {
    key: '2',
    talent: 'Jim Green',
    picture: 'https://via.placeholder.com/30',
    date: '2024/07/28',
    platforms: 'Instagram',
    completion: 70,
  },
  {
    key: '3',
    talent: 'Adi Kol',
    picture: 'https://via.placeholder.com/30',
    date: '2024/07/27',
    platforms: 'Instagram',
    completion: 90,
  },
  {
    key: '4',
    talent: 'Gal Namaan',
    picture: 'https://via.placeholder.com/30',
    date: '2024/07/26',
    platforms: 'Instagram',
    completion: 100,
  },
];

const CustomTable = () => <Table columns={columns} dataSource={data} pagination={false} />;

export default CustomTable;
