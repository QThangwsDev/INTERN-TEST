import { useEffect, useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { fetchCourseById, updateCourse } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

const EditCourse = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const loadCourse = async () => {
      setFetching(true);
      try {
        const data = await fetchCourseById(id);
        form.setFieldsValue(data);
      } catch {
        message.error("Failed to load course information");
        navigate("/courses");
      } finally {
        setFetching(false);
      }
    };

    if (id) loadCourse();
  }, [id, form, navigate]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await updateCourse(id, values);
      message.success("Course updated successfully!");
      navigate("/courses");
    } catch {
      message.error("Failed to update course!");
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
            <Card title="Edit Course" loading={fetching}>
                {!fetching && (
                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Form.Item
                    name="title"
                    label="Course Name"
                    rules={[{ required: true, message: "Please enter the course name!" }]}
                    >
                    <Input placeholder="Enter course name" />
                    </Form.Item>

                    <Form.Item
                    name="category"
                    label="Category"
                    rules={[{ required: true, message: "Please enter the category!" }]}
                    >
                    <Input placeholder="e.g., 4SKILLS, TOEIC..." />
                    </Form.Item>

                    <Form.Item
                    name="level"
                    label="Level"
                    rules={[{ required: true, message: "Please enter the level!" }]}
                    >
                    <Input placeholder="e.g., Total Comprehension, ME..." />
                    </Form.Item>

                    <Form.Item name="thumbnail" label="Thumbnail URL">
                    <Input placeholder="https://example.com/image.jpg" />
                    </Form.Item>

                    <Form.Item name="description" label="Description">
                    <Input.TextArea rows={4} placeholder="Short description of the course" />
                    </Form.Item>

                    <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading}>
                        Update
                    </Button>
                    <Button style={{ marginLeft: 12 }} onClick={() => navigate("/courses")}>
                        Cancel
                    </Button>
                    </Form.Item>
                </Form>
                )}
            </Card>
        </div>
    </div>
    
  );
};

export default EditCourse;
