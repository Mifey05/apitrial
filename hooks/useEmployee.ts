import { ApiResponse, Employee } from "@/models/employee";
import { useEffect, useState } from "react";

export const useEmployee = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const fetchEmployees = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(
        "https://dummy.restapiexample.com/api/v1/employees",
      );
      const json: ApiResponse = await response.json();
      const salaryfilter = json.data.filter(
        (employee) => Number(employee.employee_salary) > 500000,
      );
      setEmployees(salaryfilter);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    setLoading(true);
    await fetchEmployees();
  };

  useEffect(() => {
    fetchEmployees();
  }, []);
  return { employees, loading, error, refreshData };
};
