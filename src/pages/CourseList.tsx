import { useEffect, useMemo, useState } from "react";
import {
  Table,
  Button,
  Space,
  Popconfirm,
  message,
  Tag,
  Select,
  Input,
  Image,
  Empty,
  Row,
  Col,
  Typography,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchCourses, deleteCourse } from "../api/api";
import { Course } from "../types/course";
import {
  CATEGORIES,
  LEVELS,
  PAGE_DEFAULT,
  LIMIT_DEFAULT,
  LOGO_URL,
  EMPTY_TEXT,
} from "../constants/constants";
import styles from "../styles/CourseList.module.css";

const { Option } = Select;
const { Search } = Input;
const { Title, Paragraph } = Typography;

export default function CourseList() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [page, setPage] = useState(PAGE_DEFAULT);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const res = await fetchCourses();
      setData(res);
    } catch {
      message.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id?: string | number) => {
    if (!id) return;
    try {
      await deleteCourse(id);
      message.success("Course deleted successfully");
      loadCourses();
    } catch {
      message.error("Delete failed");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const filteredData = useMemo(() => {
    return data.filter((c) => {
      const matchCategory =
        category === "all" ||
        c.category?.toLowerCase() === category.toLowerCase();

      const matchLevel =
        level === "all" ||
        c.level?.toLowerCase() === level.toLowerCase();

      const matchSearch = c.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchLevel && matchSearch;
    });
  }, [data, category, level, search]);

  const columns = [
    {
      title: "Thumbnail",
      dataIndex: "thumbnail",
      width: 120,
      render: (src?: string) => (
        <Image
          src={src || "https://via.placeholder.com/100x60?text=No+Image"}
          width={100}
          height={60}
          preview={false}
          style={{ objectFit: "cover", borderRadius: 8 }}
        />
      ),
    },
    {
      title: "Course Name",
      dataIndex: "title",
    },
    {
      title: "Category",
      dataIndex: "category",
      render: (t: string) => <Tag color="blue">{t}</Tag>,
    },
    {
      title: "Level",
      dataIndex: "level",
      render: (t: string) => <Tag color="green">{t}</Tag>,
    },
    {
      title: "Description",
      dataIndex: "description",
      width: 300,
      render: (text?: string) => (
        <Paragraph ellipsis={{ rows: 2, tooltip: text }}>
          {text || "No description"}
        </Paragraph>
      ),
    },
    {
      title: "Actions",
      render: (_: unknown, r: Course) =>
        user?.role === "admin" && (
          <Space>
            <Button onClick={() => navigate(`/courses/edit/${r.id}`)}>
              Edit
            </Button>
            <Popconfirm
              title="Delete this course?"
              onConfirm={() => handleDelete(r.id)}
            >
              <Button danger>Delete</Button>
            </Popconfirm>
          </Space>
        ),
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* HEADER */}
        <Row justify="space-between" align="middle" className={styles.header}>
          <Col>
            <Space align="center">
              <Image
                src={LOGO_URL}
                preview={false}
                className={styles.logo}
              />
              <Title level={3} className={styles.title}>
                Course Management
              </Title>
            </Space>
          </Col>

          <Col>
            <Space>
              <Button type="primary" onClick={() => navigate("/courses/add")}>
                Add Course
              </Button>
              <Button danger onClick={handleLogout}>
                Logout
              </Button>
            </Space>
          </Col>
        </Row>

        {/* FILTER */}
        <Row gutter={16} className={styles.filters}>
          <Col xs={24} sm={6}>
            <Select
              value={category}
              onChange={setCategory}
              style={{ width: "100%" }}
            >
              {CATEGORIES.map((c) => (
                <Option key={c} value={c}>
                  {c === "all" ? "All Categories" : c}
                </Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} sm={6}>
            <Select
              value={level}
              onChange={setLevel}
              style={{ width: "100%" }}
            >
              {LEVELS.map((l) => (
                <Option key={l} value={l}>
                  {l === "all" ? "All Levels" : l}
                </Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} sm={8}>
            <Search
              placeholder="Search course..."
              allowClear
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>
        </Row>

        {/* TABLE */}
        <Table
          rowKey={(r) => String(r.id)}
          loading={loading}
          columns={columns}
          dataSource={filteredData}
          pagination={{
            current: page,
            pageSize: LIMIT_DEFAULT,
            total: filteredData.length,
            onChange: setPage,
          }}
          locale={{
            emptyText: <Empty description={EMPTY_TEXT} />,
          }}
          className={styles.table}
        />
      </div>
    </div>
  );
}
