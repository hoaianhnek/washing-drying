import axiosInstance from "../utils/axios";

const serviceService = {
    // lấy danh sách
    getAll() {
        return axiosInstance.get("/services");
    },

    getServices(categoryId) {
        return axiosInstance.get("/services", {
            params: {
                category_id: categoryId
            }
        });
    },
    
    // lấy chi tiết
    getById(id) {
        return axiosInstance.get(`/services/${id}`);
    },

    // tạo mới
    create(data) {
        return axiosInstance.post("/services", data);
    },

    // cập nhật
    update(id, data) {
        return axiosInstance.put(`/services/${id}`, data);
    },

    // xoá (soft delete)
    delete(id) {
        return axiosInstance.delete(`/services/${id}`);
    },

    getCategory() {
        return axiosInstance.get(`/service-categories`);
    },
};

export default serviceService;