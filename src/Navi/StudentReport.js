import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Grid, List, ListItem, ListItemText, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"; // For the arrow icon
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Registering chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const StudentReport = () => {
  const { id } = useParams(); // Get student ID from URL params
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  // Defining costs for items
  const itemCosts = {
    stationery: 5, // Cost per stationery item (e.g., pen)
    junkFood: 10,  // Cost per junk food item (e.g., lays packet)
    healthyFood: 15, // Cost per healthy food item (e.g., fruit bowl)
  };

  // Simulating fetching student data
  useEffect(() => {
    // Example API request or data lookup
    const fetchStudentData = async (studentId) => {
      // You can replace this with actual API call
      const students = [
        { id: "1", name: "Adhi", class: "VIII", section: "A", stationery: 10, junkFood: 5, healthyFood: 15 },
        { id: "14", name: "Joker", class: "X", section: "B", stationery: 7, junkFood: 3, healthyFood: 10 },
        { id: "30", name: "Davis", class: "X", section: "A", stationery: 20, junkFood: 2, healthyFood: 10 },
      ];

      const foundStudent = students.find((s) => s.id === studentId);
      setStudent(foundStudent);
    };

    fetchStudentData(id);
  }, [id]);

  if (!student) {
    return <Typography variant="h6">Student not found</Typography>;
  }

  // Grouping bill items with quantities and calculating total cost
  const groupBillItems = () => {
    const groupedItems = [];

    // Group stationery items
    if (student.stationery > 0) {
      groupedItems.push({
        item: "Pen",
        quantity: student.stationery,
        type: "Stationery",
        cost: student.stationery * itemCosts.stationery,
      });
    }

    // Group junk food items
    if (student.junkFood > 0) {
      groupedItems.push({
        item: "Lays Packet",
        quantity: student.junkFood,
        type: "Junk Food",
        cost: student.junkFood * itemCosts.junkFood,
      });
    }

    // Group healthy food items
    if (student.healthyFood > 0) {
      groupedItems.push({
        item: "Fruit Bowl",
        quantity: student.healthyFood,
        type: "Healthy Food",
        cost: student.healthyFood * itemCosts.healthyFood,
      });
    }

    return groupedItems;
  };

  const bills = groupBillItems();

  // Pie chart data
  const data = {
    labels: ["Stationery", "Junk Food", "Healthy Food"],
    datasets: [
      {
        data: [student.stationery, student.junkFood, student.healthyFood],
        backgroundColor: ["#FF6384", "#36A2EB", "#4BC0C0"],
        hoverOffset: 4,
      },
    ],
  };

  // Calculate total cost for all items
  const totalCost = bills.reduce((sum, bill) => sum + bill.cost, 0);

  return (
    <Box sx={{ padding: 3 }}>
      <Grid container spacing={2}>
        {/* Left Section for Bill */}
        <Grid item xs={12} md={6}>
          <Box sx={{ padding: 2, border: "1px solid green", borderRadius: 2 }}>
            <Typography variant="h5">Bill Details</Typography>
            <Typography variant="body1">Student: {student.name}</Typography>
            <Typography variant="body1">Class: {student.class}</Typography>
            <Typography variant="body1">Section: {student.section}</Typography>
            
            {/* Accordion for dynamic bill */}
            <Accordion sx={{ marginTop: 2, backgroundColor: "#f5f5f5" }}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
              >
                <Typography variant="h6">Bill No: 1</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  {bills.map((bill, index) => (
                    <ListItem key={index}>
                      <ListItemText
                        primary={`${bill.quantity} x ${bill.item} (${bill.type}) - Cost: ₹${bill.cost}`}
                      />
                    </ListItem>
                  ))}
                </List>
                <Typography variant="h6" sx={{ marginTop: 2 }}>
                  Total Cost: ₹{totalCost}
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Box>
        </Grid>

        {/* Right Section for Pie Chart */}
        <Grid item xs={12} md={6} sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
            <Pie data={data} width={250} height={250} /> {/* Larger Pie chart */}
          </Box>
        </Grid>
      </Grid>

      {/* Back Button */}
      <Box sx={{ textAlign: "center", marginTop: 3 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate("/student-master")}
        >
          Back to Student Master
        </Button>
      </Box>
    </Box>
  );
};

export default StudentReport;
