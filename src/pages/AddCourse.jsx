import { useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { createCourse } from "../api/api"; 
import { useNavigate } from "react-router-dom";

const AddCourse = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await createCourse(values);
      message.success("Course created successfully!");
      navigate("/courses");
    } catch{
      message.error("Failed to create course!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e8f5e8 0%, #d0f0d0 30%, #b0e0e6 70%, #e6f7ff 100%)",
        padding: 24,
      }}>
        <div style={{ padding: 24, maxWidth: 800, margin: "0 auto" }}>
            <Card title="Create Course">
                <Form form={form} layout="vertical" onFinish={onFinish}>
                <Form.Item
                    name="title"
                    label="Course Title"
                    rules={[{ required: true, message: "Please enter Course Title!" }]}
                >
                    <Input placeholder="Enter course title" />
                </Form.Item>

                <Form.Item
                    name="category"
                    label="Category"
                    rules={[{ required: true, message: "Please enter Category !" }]}
                >
                    <Input placeholder="Example: 4SKILLS, TOEIC, IELTS..." />
                </Form.Item>

                <Form.Item
                    name="level"
                    label="Level"
                    rules={[{ required: true, message: "Please enter Level !" }]}
                >
                    <Input placeholder="example: Total Comprehension, ME, EF..." />
                </Form.Item>

                <Form.Item name="thumbnail" label="Thumbnail URL">
                    <Input placeholder="https://example.com/image.jpg" />
                </Form.Item>

                <Form.Item name="description" label="Description">
                    <Input.TextArea rows={4} placeholder="Enter course description " />
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading}>
                    Create 
                    </Button>
                    <Button style={{ marginLeft: 12 }} onClick={() => navigate("/courses")}>
                    Cancel
                    </Button>
                </Form.Item>
                </Form>
            </Card>
        </div>
    </div>
  );
};

export default AddCourse;