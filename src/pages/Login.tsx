import { Card, Form, Input, Button, Typography, message } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { AuthApi } from '../api/authApi';
import { useNavigate } from 'react-router-dom';
import { setProfileData } from '../redux/slices/profileSlice';
import { useAppDispatch } from '../redux/hooks';
import { useTranslation } from 'react-i18next';


const { Title } = Typography;

const Login = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const onFinish = async (values: { email: string; password: string }) => {
        setLoading(true);
        try {
            const response = await AuthApi.login(values.email, values.password);

            if (response.status === 200 && response.data) {
              
                dispatch(setProfileData(response.data)); 
                
                message.success(`${t('loginSuccess')}`);
                
                navigate('/', { replace: true });

            }

        } catch (error) {
            console.error(`${t('loginError')}`, error);
            message.error(`${t('loginErrorText')}`);
            
        } finally {
            setLoading(false);
        }
    };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'var(--light-gray)',
        padding: '1rem',
      }}
    >
      <Card
        style={{
          width: 360,
          borderRadius: 16,
          boxShadow: '0 8px 24px var(--shadow-black)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={3} style={{ margin: 0 }}>
            {(t('login'))}
          </Title>
        </div>

        <Form
          name="login"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
          requiredMark={false}
        >
          <Form.Item
            name="email"
            label={t('email')}
            rules={[
              { required: true, message: `${t('emailRequired')}` },
              { type: 'email', message: `${t('validEmail')}` },
            ]}
          >
            <Input
              prefix={<MailOutlined style={{ color: 'var(--icon-gray)' }} />}
              placeholder={t('exampleMail')}
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={t('password')}
            rules={[{ required: true, message: `${t('passwordRequired')}` }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: 'var(--icon-gray)' }} />}
              placeholder="••••••••"
              size="large"
            />
          </Form.Item>

          <Form.Item style={{ marginTop: 24 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              block
              style={{
                borderRadius: 8,
                backgroundColor: 'var(--middle-dark-blue)'
              }}
            >
              {(t('login'))}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
