import { useEffect, useState } from "react";
import customerService from "../../../../services/customerService";

export default function useCustomers() {
  const [customers, setCustomers] = useState([]);

  const loadCustomers = async () => {
    try {
      const data = await customerService.getAll();
      setCustomers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const createCustomer = async (form) => {
    await customerService.create(form);
    await loadCustomers();
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  return {
    customers,
    createCustomer,
  };
}