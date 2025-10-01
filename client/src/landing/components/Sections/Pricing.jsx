import React from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import CardActions from "@mui/joy/CardActions";
import Chip from "@mui/joy/Chip";
import Typography from "@mui/joy/Typography";
import ListItem from "@mui/joy/ListItem";
import List from "@mui/joy/List";
import ListItemDecorator from "@mui/joy/ListItemDecorator";
import Check from "@mui/icons-material/Check";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../style/index.css";
import "../../style/flexboxgrid.min.css";

export default function Pricing() {
  return (
    <div
      id="pricing"
      style={{
        display: "flex",
        justifyContent: "center", // Center horizontally
        alignItems: "center", // Center vertically
        height: "100vh", // Make the parent container take full viewport height
      }}
    >
      <Card
        variant="solid"
        color="primary"
        invertedColors
        sx={{
          boxShadow: "lg",
          backgroundColor: "rgb(10,65,145)",
          marginRight: "30px",
          width: 400,
          maxWidth: "100%",
          display: "flex",
          flexDirection: "column", // Center content vertically
          alignItems: "center", // Center content horizontally
          justifyContent: "center", // Alternative for vertical centering (optional)
          overflow: "auto",
          resize: "horizontal",
        }}
      >
        <h2
          className="extraBold"
          sx={{ mb: 2, backgroundColor: "rgb(58,102,167)", color: "white" }}
        >
          Check Our Pricing
        </h2>
        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
          <Chip
            size="sm"
            variant="solid"
            color="primary"
            style={{ fontSize: 16 }}
            sx={{ backgroundColor: "transparent", color: "white" }}
          >
            Standard Plan
          </Chip>
          {/* <Chip size="sm" variant="solid" color="primary" style={{ fontSize: 16 }}>
            Features
          </Chip> */}
        </Box>

        <div style={{ display: "flex", alignItems: "center" }}>
          {" "}
          {/* Center pricing text horizontally */}
          <Typography
            level="h2"
            variant="solid"
            color="primary"
            sx={{ backgroundColor: "transparent", color: "white" }}
          >
            ₹249/-{" "}
            <Typography
              fontSize="sm"
              variant="solid"
              color="primary"
              style={{ fontSize: 16 }}
              sx={{ backgroundColor: "transparent", color: "white" }}
            >
              / 6 month
            </Typography>
          </Typography>
        </div>

        <CardContent sx={{ textAlign: "center" }}>
          {" "}
          {/* Center content within CardContent */}
          <Typography
            level="title-lg"
            variant="solid"
            color="primary"
            sx={{ backgroundColor: "transparent", color: "white" }}
          >
            Features
          </Typography>
          <Typography
            level="body-md"
            variant="solid"
            color="primary"
            sx={{ backgroundColor: "transparent", color: "white" }}
          >
            <List size="sm" sx={{ mx: "calc(-1 * var(--ListItem-paddingX))" }}>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                All features in the Premium Plan
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                User-Friendly Registration and Profile Creation
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Job Search and Filters
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Job Recommendations
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Application Tracking
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Networking Opportunities
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Job Alerts
              </ListItem>
            </List>
          </Typography>
        </CardContent>

        <CardActions
          sx={{ justifyContent: "center", backgroundColor: "transparent" }}
        >
          {" "}
          {/* Center button horizontally */}
          <Button variant="solid" sx={{ width: "300px" }}>
            Purchase Now
          </Button>
        </CardActions>
      </Card>
      <Card
        variant="solid"
        color="primary"
        invertedColors
        sx={{
          backgroundColor: "rgb(10,65,145)",
          boxShadow: "lg",
          width: 400,
          maxWidth: "100%",
          display: "flex",
          flexDirection: "column", // Center content vertically
          alignItems: "center", // Center content horizontally
          justifyContent: "center", // Alternative for vertical centering (optional)
          overflow: "auto",
          resize: "horizontal",
        }}
      >
        <h2 className="extraBold" sx={{ mb: 2 }} color="primary">
          Check Our Pricing
        </h2>
        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
          <Chip
            size="sm"
            variant="solid"
            color="primary"
            style={{ fontSize: 16 }}
            sx={{ backgroundColor: "transparent", color: "white" }}
          >
            Premium Plan
          </Chip>
          {/* <Chip size="sm" variant="solid" color="primary" style={{ fontSize: 16 }}>
            Features
          </Chip> */}
        </Box>

        <div style={{ display: "flex", alignItems: "center" }}>
          {" "}
          {/* Center pricing text horizontally */}
          <Typography
            level="h2"
            variant="solid"
            color="primary"
            sx={{ backgroundColor: "transparent", color: "white" }}
          >
            ₹399/-{" "}
            <Typography
              fontSize="sm"
              variant="solid"
              color="primary"
              style={{ fontSize: 16 }}
              sx={{ backgroundColor: "transparent", color: "white" }}
            >
              /1 Year
            </Typography>
          </Typography>
        </div>

        <CardContent sx={{ textAlign: "center" }}>
          {" "}
          {/* Center content within CardContent */}
          <Typography
            level="title-lg"
            variant="solid"
            color="primary"
            sx={{ backgroundColor: "transparent", color: "white" }}
          >
            Features
          </Typography>
          <Typography
            level="body-md"
            variant="solid"
            color="primary"
            sx={{ backgroundColor: "transparent" }}
          >
            <List size="sm" sx={{ mx: "calc(-1 * var(--ListItem-paddingX))" }}>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                All features in the Premium Plan
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                User-Friendly Registration and Profile Creation
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Job Search and Filters
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Job Recommendations
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Application Tracking
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Networking Opportunities
              </ListItem>
              <ListItem sx={{ color: "white" }}>
                <ListItemDecorator>
                  <Check />
                </ListItemDecorator>
                Job Alerts
              </ListItem>
            </List>
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: "center" }}>
          {" "}
          {/* Center button horizontally */}
          <Button variant="solid" sx={{ width: "300px" }}>
            Purchase Now
          </Button>
        </CardActions>
      </Card>
    </div>
  );
}
