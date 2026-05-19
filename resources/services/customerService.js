import axiosInstance from "../utils/axios";

const customerService = {
    // lấy danh sách
    getAll() {
        return axiosInstance.get("/customers");
    },

    // lấy chi tiết
    getById(id) {
        return axiosInstance.get(`/customers/${id}`);
    },

    // tạo mới
    create(data) {
        return axiosInstance.post("/customers", data);
    },

    // cập nhật
    update(id, data) {
        return axiosInstance.put(`/customers/${id}`, data);
    },

    // xoá (soft delete)
    delete(id) {
        return axiosInstance.delete(`/customers/${id}`);
    },

    getCategory() {
        return axiosInstance.get(`/service-categories`);
    },
};

export default customerService;