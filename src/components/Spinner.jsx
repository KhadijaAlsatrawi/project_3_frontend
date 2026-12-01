import { LoadingOutlined } from '@ant-design/icons';
import { Flex, Spin } from 'antd';

function Spinner() {
    return (
        <Flex align="center" gap="medium">
            <Spin indicator={<LoadingOutlined spin />} />
        </Flex>
    )
}

export default Spinner;