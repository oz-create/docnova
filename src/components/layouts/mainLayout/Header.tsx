import { Button, Dropdown, Typography, Space, Row, Col } from 'antd';
import { DownOutlined, GlobalOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useAppDispatch } from '../../../redux/hooks';
import { logout } from '../../../redux/slices/profileSlice';
import { useSelector } from 'react-redux';
import { persistor, type RootState } from '../../../redux/store';
import type { MenuProps } from 'antd';

const { Title } = Typography;

const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState<string>(i18n.language || 'tr');
  const dispatch = useAppDispatch();
  const jwt = useSelector((state: RootState) => state.profile.jwt);
  const isLogged = Boolean(jwt);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
  };

  const logoutClick = () => {
    dispatch(logout());
    persistor.purge();
  };

  const menu: MenuProps = {
    items: [
      { key: 'en', label: 'EN' },
      { key: 'tr', label: 'TR' },
    ],
    onClick: ({ key }) => changeLanguage(key),
  };

  return (
    <div
      style={{
        padding: '0 2rem',
        background: 'var(--dark-blue)',
        boxShadow: '0 2px 6px var(--middle-dark-blue)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <Row
        justify="space-between"
        align="middle"
        style={{ minHeight: 64 }}
        wrap
      >
        <Col>
          <Title level={4} style={{ margin: 0, color: 'var(--light-gray)' }}>
            {isLogged ? t('welcome') : 'Docnova'}
          </Title>
        </Col>

        <Col style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Space>
            <Dropdown menu={menu} placement="bottomRight">
              <Button type="default" icon={<GlobalOutlined />} size="middle">
                {currentLang.toUpperCase()} <DownOutlined />
              </Button>
            </Dropdown>
          </Space>

          {isLogged && (
            <Button onClick={logoutClick}>
              {t('logout')}
            </Button>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default Header;
