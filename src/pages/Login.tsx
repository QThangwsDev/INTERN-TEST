import { Form, Input, Button, Card, message } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Login.module.css";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values: { email: string; password: string }) => {
    const res = await login(values);
    if (res.success) {
      message.success("Login success");
      navigate("/courses");
    } else {
      message.error(res.message);
    }
  };

  return (
    <div className={styles.wrapper}>
      <Card title="Login" style={{ width: 400 }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item 
            name="email"
            label="Email"
            rules={[
              { required: true, type: "email" },
              {type: "email", message: ""},
              ]}>
            <Input placeholder="EMAIL" />
          </Form.Item>
          <Form.Item 
            name="password" 
            label="Password"
            rules={[
              { required: true },
              { min: 6, message: "Password must be at least 6 characters" },
              ]}>
            <Input.Password placeholder="PASSWORD" />
          </Form.Item>
          <Button block type="primary" htmlType="submit" loading={loading}>
            Login
          </Button>
        </Form>
          <p>Test account: michael.williams@x.dummyjson.com</p>
          <p>Test pass: michaelwpass</p>
      </Card>
    </div>
  );
}
