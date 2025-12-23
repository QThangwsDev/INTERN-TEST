import { useState } from "react";
import { Form, Input, Button, Card, message, Space } from "antd";
import { createCourse } from "../api/api";
import { useNavigate } from "react-router-dom";
import styles from "../styles/AddCourse.module.css";

export default function AddCourse() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await createCourse(values);
      message.success("Course created successfully!");
      navigate("/courses");
    } catch {
      message.error("Failed to create course!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card title="Create Course">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="title"
            label="Course Title"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="level"
            label="Level"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="thumbnail" label="Thumbnail URL">
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <Input.TextArea rows={4} />
          </Form.Item>

          {/* ACTIONS */}
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Create
            </Button>
            <Button onClick={() => navigate("/courses")}>
              Cancel
            </Button>
          </Space>
        </Form>
      </Card>
    </div>
  );
}
