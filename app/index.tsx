// https://dummy.restapiexample.com/api/v1/employees
import { useEmployee } from "@/hooks/useEmployee";
import { Employee } from "@/models/employee";
import { cardColors } from "@/styles/cardcolors";
import { styles } from "@/styles/styles";
import React from "react";
import { ActivityIndicator, Button, FlatList, Text, View } from "react-native";

export default function index() {
  const { employees, loading, error, refreshData } = useEmployee();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading employees...</Text>
      </View>
    );
  } else if (error) {
    return (
      <View style={styles.center}>
        <Text>Failed to load data</Text>
        <Button title="Retry" onPress={refreshData} />
      </View>
    );
  } else if (employees.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No employees found</Text>
        <Button title="Retry" onPress={refreshData} />
      </View>
    );
  }
  return (
    <View style={styles.listcenter}>
      <Button title="Retry" onPress={refreshData} />
      <FlatList<Employee>
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            {item.employee_age >= 50 ? (
              <View style={cardColors.card50}>
                <Text>
                  Name: <Text>{item.employee_name}{"\n"}</Text>
                  ID: <Text>{item.id}{"\n"}</Text>
                  Salary: <Text>{item.employee_salary}{"\n"}</Text>
                  Age: <Text>{item.employee_age}</Text>
                </Text>
              </View>
            ) : item.employee_age >= 40 ? (
              <View style={cardColors.card40}>
                <Text>
                  Name: <Text>{item.employee_name}{"\n"}</Text>
                  ID: <Text>{item.id}{"\n"}</Text>
                  Salary: <Text>{item.employee_salary}{"\n"}</Text>
                  Age: <Text>{item.employee_age}</Text>
                </Text>
              </View>
            ) : item.employee_age >= 30 ? (
              <View style={cardColors.card30}>
                <Text>
                  Name: <Text>{item.employee_name}{"\n"}</Text>
                  ID: <Text>{item.id}{"\n"}</Text>
                  Salary: <Text>{item.employee_salary}{"\n"}</Text>
                  Age: <Text>{item.employee_age}</Text>
                </Text>
              </View>
            ) : item.employee_age >= 20 ? (
              <View style={cardColors.card20}>
                <Text>
                  Name: <Text>{item.employee_name}{"\n"}</Text>
                  ID: <Text>{item.id}{"\n"}</Text>
                  Salary: <Text>{item.employee_salary}{"\n"}</Text>
                  Age: <Text>{item.employee_age}</Text>
                </Text>
              </View>
            ) : null}
          </View>
        )}
      />
    </View>
  );
}
