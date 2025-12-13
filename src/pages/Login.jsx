import { Card, Form, Input, Button, message, Typography, Image } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const { Title } = Typography;

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    const { email, password } = values;

    const res = await login({ email, password });

    if (res.success) {
      message.success("Login success");
      navigate("/courses");
    } else {
      message.error(res.message || "Login Fail!");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f8ff 0%, #e6f7ff 100%)", 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <Card
        style={{
          maxWidth: 450,
          width: "100%",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0, 102, 51, 0.15)",
          border: "1px solid #e0e0e0",
        }}
        bodyStyle={{ padding: "40px 32px" }}
      >
        <Title
          level={3}
          style={{
            textAlign: "center",
            marginBottom: 32,
            color: "#003366", 
            fontWeight: "bold",
          }}
        >
          Login
        </Title>

        <Form form={form} layout="vertical" onFinish={onFinish} autoComplete="off">
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Email Invalid!" },
            ]}
          >
            <Input
              size="large"
              placeholder="Email"
              style={{ borderRadius: "8px" }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Please enter your password!" },
              {min: 6, message: "Password must be at least 6 characters!"}
            ]}
          >
            <Input.Password
              size="large"
              placeholder="Password"
              style={{ borderRadius: "8px" }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
              style={{
                backgroundColor: "#00a651",
                borderColor: "#00a651",
                borderRadius: "8px",
                fontWeight: "bold",
                height: "48px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#008c45")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#00a651")}
            >
              Login
            </Button>
          </Form.Item>
        </Form>

        <div style={{ marginTop: 32, fontSize: 13, color: "#666", textAlign: "center" }}>
          <p>
            <strong>Test Acount:</strong>
          </p>
          <p>Email: michael.williams@x.dummyjson.com / Pass: michaelwpass</p>
          
        </div>
      </Card>
    </div>
  );
}