import { useEffect, useState } from "react";
import { Table, Input,Button,Space, Popconfirm, message, Avatar, Typography, Tag, Select, Row, Col, Image,} from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchCourses, deleteCourseApi } from "../api/api";

const { Search } = Input;
const { Title } = Typography;
const { Option } = Select;

const LOGO_URL = "https://jaxtina.com/wp-content/themes/jax2024/img/logo.svg";

const CourseList = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  const categories = ["all", "4SKILLS", "TOEIC", "IELTS", "VSTEP", "Listening, Reading"];
  const levels = ["all", "Total Comprehension", "ME", "EF", "FI"];

  const loadCourses = async (resetPage = false) => {
    setLoading(true);
    try {
      const res = await fetchCourses({
        page: resetPage ? 1 : page,
        limit,
        search: searchText,
        category: categoryFilter,
        level: levelFilter,
      });

      const courses = Array.isArray(res) ? res : [];
      setData(courses);

      if (courses.length < limit) {
        setTotal((resetPage ? 1 : page) * limit - (limit - courses.length));
      } else {
        setTotal((resetPage ? 1 : page) * limit + 1);
      }
    } catch {
      message.error("Failed to load courses");
      setData([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const handleLogoClick = () => {
    setSearchText("");
    setCategoryFilter("all");
    setLevelFilter("all");
    setPage(1);
    loadCourses(true);
    message.info("Filters reset to default");
  };

  useEffect(() => {
    setPage(1);
    loadCourses(true);
  }, [searchText, categoryFilter, levelFilter]);

  useEffect(() => {
    if (page >= 1) loadCourses();
  }, [page]);

  const handleDelete = async (id) => {
    try {
      await deleteCourseApi(id);
      message.success("Course deleted successfully!");
      loadCourses();
    } catch {
      message.error("Delete failed!");
    }
  };

  const columns = [
    {
      title: "Thumbnail",
      key: "thumbnail",
      render: (_, record) => (
        <Avatar
          shape="square"
          size={64}
          src={record.thumbnail || "https://via.placeholder.com/64"}
        />
      ),
    },
    { title: "Course Name", dataIndex: "title" },
    {
      title: "Category",
      dataIndex: "category",
      render: (text) => <Tag color="blue">{text || "None"}</Tag>,
    },
    {
      title: "Level",
      dataIndex: "level",
      render: (text) => <Tag color="green">{text || "Beginner"}</Tag>,
    },
    { title: "Description", dataIndex: "description", ellipsis: true, width: 300 },
    {
      title: "Actions",
      render: (_, record) => (
        <Space size="middle">
          <Button onClick={() => navigate(`/courses/edit/${record.id}`)}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this course?"
            okText="Delete"
            cancelText="Cancel"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e8f5e8 0%, #d0f0d0 30%, #b0e0e6 70%, #e6f7ff 100%)",
        padding: 24,
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* Header */}
        <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
          <Col>
            <Space align="center">
              <Image
                src={LOGO_URL}
                alt="Jaxtina Logo"
                preview={false}
                height={60}
                style={{
                  cursor: "pointer",
                  objectFit: "contain",
                  maxWidth: "200px",
                }}
                onClick={handleLogoClick}
              />
              <Title level={3} style={{ margin: "0 0 0 16px", color: "#003366" }}>
                Course Management
              </Title>
            </Space>
          </Col>

          <Col>
            <Space>
              <span>Welcome, <strong>{user?.firstName || "Admin"}</strong></span>
              <Button type="primary" onClick={() => navigate("/courses/add")}>
                Add Course
              </Button>
              <Button
                danger
                type="primary"
                style={{
                  backgroundColor: "#fbadad",
                  borderColor: "#ff4d4f",
                }}
                onClick={() => {
                  logout();
                  message.success("Logged out successfully!");
                  navigate("/login");
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5222d")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fbadad")}
              >
                Logout
              </Button>
            </Space>
          </Col>
        </Row>

        {/* Filters / Search */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }} align="middle">
          <Col xs={24} sm={6}>
            <Select
              value={categoryFilter}
              onChange={setCategoryFilter}
              style={{ width: "100%" }}
            >
              {categories.map((cat) => (
                <Option key={cat} value={cat}>
                  {cat === "all" ? "All Categories" : cat}
                </Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} sm={6}>
            <Select
              value={levelFilter}
              onChange={setLevelFilter}
              style={{ width: "100%" }}
            >
              {levels.map((lvl) => (
                <Option key={lvl} value={lvl}>
                  {lvl === "all" ? "All Levels" : lvl}
                </Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} sm={6}>
            <Search
              placeholder="Search course name..."
              allowClear
              enterButton="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onSearch={(value) => setSearchText(value.trim())}
              style={{ width: "100%" }}
            />
          </Col>
        </Row>

        {/* Table */}
        <Table
          rowKey="id"
          loading={loading}
          columns={columns}
          dataSource={data}
          pagination={{
            current: page,
            pageSize: limit,
            total: total,
            onChange: (p) => setPage(p),
          }}
          style={{ background: "rgba(255, 255, 255, 0.9)", borderRadius: "12px", overflow: "hidden" }}
        />
      </div>
    </div>
  );
};

export default CourseList;