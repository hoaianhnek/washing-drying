import { useEffect, useState } from "react";
import serviceService from "../../../../services/serviceService";

export default function useServices() {
    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);
    const [categoryId, setCategoryId] = useState(null);
    const [loading, setLoading] = useState(false);

    // 🔹 load categories
    const loadCategories = async () => {
        try {
            const res = await serviceService.getCategory();
            const data = res.data || res;

            setCategories(data);

            if (data.length > 0) {
                setCategoryId(data[0].id);
            }

        } catch (err) {
            console.error(err);
        }
    };

    // 🔹 load services
    const loadServices = async (id) => {
        try {
            setLoading(true);
            const res = await serviceService.getServices(id);
            setServices(res);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // 🔹 delete
    const deleteService = async (id) => {
        try {
            await serviceService.delete(id);
            loadServices(categoryId);
        } catch (err) {
            console.error(err);
        }
    };

    // 🔹 init
    useEffect(() => {
        loadCategories();
    }, []);

    useEffect(() => {
        if (categoryId) {
            loadServices(categoryId);
        }
    }, [categoryId]);

    return {
        services,
        categories,
        categoryId,
        setCategoryId,
        loadServices,
        deleteService,
        loading
    };

}