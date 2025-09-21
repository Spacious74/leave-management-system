"use client"
import type React from "react"
import { useState } from "react"
import { Card, CardContent, TextField, Button, Select, MenuItem, FormControl, Typography, Link, Container} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
type FormElementEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
import { registerUser } from "../services/auth.service";
export default function RegistrationPage() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "employee",
  })

  const handleInputChange = (field: string) => (event: FormElementEvent | SelectChangeEvent) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }))
  }

  const handleSubmit = async(event: React.FormEvent) => {
    event.preventDefault()
    if(!formData.email || !formData.fullName || !formData.role || !formData.password){
      console.log("Invalid data"); return;
    }
    console.log("Form Data : ",formData);
    try {
      const res = await registerUser(formData);
      console.log("User registered:", res);
    } catch (err: unknown) {
      console.log(err)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Container maxWidth="sm" className="flex-1 flex items-center justify-center p-8 rounded-2xl">

        <Card className="w-full max-w-md shadow-lg">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <Typography variant="h5" className="font-extrabold text-gray-900 mb-3">Create your account</Typography>
              <Typography variant="body1" className="text-gray-600">
                Join Leave Management App to manage your leaves efficiently.
              </Typography>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Typography variant="body2" className="font-medium text-gray-700 mb-2">Full Name</Typography>
                <TextField fullWidth placeholder="Full Name"
                  value={formData.fullName} onChange={handleInputChange("fullName")}
                  variant="outlined" className="bg-gray-50" size="small"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#f9fafb",
                      "& fieldset": {
                        borderColor: "#e5e7eb",
                      },
                      "&:hover fieldset": {
                        borderColor: "#d1d5db",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#2563eb",
                      },
                    },
                  }}
                />
              </div>

              <div>
                <Typography variant="body2" className="font-medium text-gray-700 mb-2">Email</Typography>
                <TextField fullWidth type="email" placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange("email")}
                  variant="outlined" size="small"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#f9fafb",
                      "& fieldset": {
                        borderColor: "#e5e7eb",
                      },
                      "&:hover fieldset": {
                        borderColor: "#d1d5db",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#2563eb",
                      },
                    },
                  }}
                />
              </div>

              <div>
                <Typography variant="body2" className="font-medium text-gray-700 mb-2">Password</Typography>
                <TextField fullWidth type="password" placeholder="Enter a strong password"
                  value={formData.password} onChange={handleInputChange("password")}
                  variant="outlined" size="small"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#f9fafb",
                      "& fieldset": {
                        borderColor: "#e5e7eb",
                      },
                      "&:hover fieldset": {
                        borderColor: "#d1d5db",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#2563eb",
                      },
                    },
                  }}
                />
              </div>

              <div>
                <Typography variant="body2" className="font-medium text-gray-700 mb-2">Role</Typography>
                <FormControl fullWidth>
                  <Select value={formData.role} onChange={handleInputChange("role")}
                    displayEmpty size="small"
                    sx={{
                      backgroundColor: "#f9fafb",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#e5e7eb",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#d1d5db",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#2563eb",
                      },
                    }}
                  >
                    <MenuItem value="employee">Employee</MenuItem>
                    <MenuItem value="manager">Manager</MenuItem>
                    <MenuItem value="hr">HR</MenuItem>
                    {/* <MenuItem value="Admin">Admin</MenuItem> */}
                  </Select>
                </FormControl>
              </div>

              <Button type="submit" fullWidth variant="contained" size="small"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg"
                sx={{
                  backgroundColor: "#2563eb",
                  "&:hover": {
                    backgroundColor: "#1d4ed8",
                  },
                  textTransform: "none",
                  fontSize: "1rem",
                  fontWeight: 500,
                  padding: "12px 0",
                }}
              >
                Register
              </Button>
            </form>

            <div className="text-center mt-6">
              <Typography variant="body2" className="text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                  Login
                </Link>
                
              </Typography>
            </div>
          </CardContent>
        </Card>
      </Container>
    </div>
  )
}
