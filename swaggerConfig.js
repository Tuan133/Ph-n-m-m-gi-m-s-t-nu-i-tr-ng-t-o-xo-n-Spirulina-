export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API Document - Đồ án Sensors",
    version: "1.0.0",
    description: "Đã thiết lập JSON Web Token (JWT) cho tính năng Login và Xóa. Hỗ trợ thêm mới Definition trực tiếp."
  },
  servers: [{ url: "http://localhost:8000" }],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
    }
  },
  paths: {
    "/api/Users/login": {
      post: {
        summary: "Đăng nhập lấy Token (Auth)", tags: ["Auth"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  username: { type: "string", example: "Đinh Ngọc Bảo" },
                  password: { type: "string", example: "123" }
                }
              }
            }
          }
        },
        responses: { "200": { description: "Thành công" } }
      }
    },
    "/api/Sensors/definitions": {
      get: { summary: "Lấy tất cả các cấu trúc", tags: ["Definitions"], responses: { "200": { description: "Thành công" } } },
      post: {
        summary: "Tạo cấu trúc mới", tags: ["Definitions"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  version_id: { type: "string", example: "v3" },
                  active: { type: "boolean", example: false },
                  columns: { 
                    type: "array", 
                    items: { type: "object" }, 
                    example: [
                      { "key": "temp", "type": "number", "label": "Nhiệt độ" },
                      { "key": "hum", "type": "number", "label": "Độ ẩm" }
                    ] 
                  }
                }
              }
            }
          }
        },
        responses: { "201": { description: "Tạo thành công" } }
      }
    },
    "/api/Sensors/definitions/active": { get: { summary: "Lấy cấu trúc đang Active", tags: ["Definitions"], responses: { "200": { description: "Thành công" } } } },
    "/api/Sensors/active-definition": { get: { summary: "Lấy records cho definition đang active", tags: ["Records"], responses: { "200": { description: "Thành công" } } } },
    "/api/Sensors/filter": { post: { summary: "Lọc records theo ngưỡng", tags: ["Records"], responses: { "200": { description: "Thành công" } } } },
    "/api/Sensors/large-definitions": { get: { summary: "Lấy records của cấu trúc bảng có >= 5 trường", tags: ["Records"], responses: { "200": { description: "Thành công" } } } },
    "/api/Sensors/recent": { get: { summary: "Xuất các record tạo sau 1/2/2026", tags: ["Records"], responses: { "200": { description: "Thành công" } } } },
    "/api/Sensors/{definition_id}/GetAllRecords": {
      get: { 
        summary: "Lấy tất cả records theo ID cấu trúc", tags: ["Records"],
        parameters: [{ name: "definition_id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Thành công" } } 
      }
    },

    "/api/Sensors/{definition_id}/DeleteRecords": {
      post: { 
        summary: "Xóa đồng loạt records (CẦN TOKEN)", tags: ["Records"], security: [{ bearerAuth: [] }],
        parameters: [{ name: "definition_id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Xóa thành công" }, "401": { description: "Thiếu Token" } } 
      }
    },
  
    "/api/Sensors/{definition_id}/UpdateRecordById/{id}": {
      post: { 
        summary: "Cập nhật record bằng ID", tags: ["Records"],
        parameters: [
          { name: "definition_id", in: "path", required: true, schema: { type: "string" } },
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: { "200": { description: "Thành công" } } 
      }
    },
    "/api/Users": {
      post: { 
        summary: "Tạo User mới", 
        tags: ["Users"], 
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string", example: "Đinh Ngọc Bảo" },
                  email: { type: "string", example: "bao@example.com" },
                  password: { type: "string", example: "123" }
                }
              }
            }
          }
        },
        responses: { "201": { description: "Thành công" } } 
      },
      get: { summary: "Lấy danh sách Users", tags: ["Users"], responses: { "200": { description: "Thành công" } } }
    },
    "/api/Users/{id}": {
      delete: { 
        summary: "Xóa 1 User (CẦN TOKEN)", tags: ["Users"], security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Xóa thành công" }, "401": { description: "Thiếu Token" } } 
      }
    }
  }
};