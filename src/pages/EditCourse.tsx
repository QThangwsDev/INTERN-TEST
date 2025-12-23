import { useEffect, useState } from "react";
import { Form, Input, Button, Card, message, Space } from "antd";
import { fetchCourseById, updateCourse } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";
import styles from "../styles/EditCourse.module.css";

export default function EditCourse() {
  const [form] = Form.useForm();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      try {
        const data = await fetchCourseById(id);
        form.setFieldsValue(data);
      } catch {
        message.error("Failed to load course");
        navigate("/courses");
      }
    };

    load();
  }, [id, form, navigate]);

  const onFinish = async (values: any) => {
    if (!id) return;

    try {
      setLoading(true);
      await updateCourse(id, values);
      message.success("Updated successfully");
      navigate("/courses");
    } catch {
      message.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Card title="Edit Course">
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="level" label="Level" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="thumbnail" label="Thumbnail">
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Description">
            <Input.TextArea rows={4} />
          </Form.Item>

         
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Update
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
