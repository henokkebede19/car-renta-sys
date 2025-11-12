import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
  FaCar,
  FaCheckCircle,
  FaTimesCircle,
  FaSignOutAlt,
  FaPlus,
} from "react-icons/fa";
import AddVehicleModal from "../components/AddVehicleModal";

function AdminDashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [selectedTab, setSelectedTab] = useState("pending");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const config = {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      };

      const [vRes, bRes, pRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/vehicles`, config),
        axios.get(`${import.meta.env.VITE_API_URL}/bookings`, config),
        axios.get(`${import.meta.env.VITE_API_URL}/bookings/pending`, config),
      ]);

      setVehicles(vRes.data);
      setBookings(bRes.data);
      setPendingBookings(pRes.data);
      setError("");
    } catch (err) {
      console.error("Admin dashboard error:", err);
      if (err.response?.status === 401 || err.response?.status === 403) {
        setError("Unauthorized. Please login as admin.");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setError(
          "Failed to load admin data. " +
            (err.response?.data?.message || err.message)
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyBooking = async (bookingId, status, notes = "") => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `${import.meta.env.VITE_API_URL}/bookings/${bookingId}/verify`,
        { status, notes },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );

      fetchData();
      alert(`Booking ${status.toLowerCase()} successfully!`);
    } catch (err) {
      console.error("Verification error:", err);
      alert(
        "Failed to verify booking: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleVehicleStatusChange = async (vehicleId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `${import.meta.env.VITE_API_URL}/vehicles/${vehicleId}/status`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );

      fetchData();
      alert(`Vehicle status updated to ${newStatus}`);
    } catch (err) {
      console.error("Status update error:", err);
      alert("Failed to update vehicle status");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
        <span className="ml-3 text-gray-600">Loading admin dashboard...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <Link to="/login" className="text-blue-600 hover:underline">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <FaCar className="text-blue-600 text-3xl mr-2" />
              <span className="text-2xl font-bold text-gray-900">
                Admin Panel
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition"
              >
                Home
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center text-red-600 hover:text-red-700 px-3 py-2 rounded-md text-sm font-medium transition"
              >
                <FaSignOutAlt className="mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-4xl font-bold mb-8 text-gray-900">
          Admin Dashboard
        </h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Total Vehicles
            </h3>
            <p className="text-4xl font-bold text-blue-600">
              {vehicles.length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Total Bookings
            </h3>
            <p className="text-4xl font-bold text-green-600">
              {bookings.length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Pending Verification
            </h3>
            <p className="text-4xl font-bold text-orange-600">
              {pendingBookings.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setSelectedTab("pending")}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === "pending"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Pending Verifications ({pendingBookings.length})
              </button>
              <button
                onClick={() => setSelectedTab("all")}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === "all"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                All Bookings ({bookings.length})
              </button>
              <button
                onClick={() => setSelectedTab("vehicles")}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === "vehicles"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Vehicles ({vehicles.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Pending Bookings Tab */}
            {selectedTab === "pending" && (
              <div className="space-y-4">
                {pendingBookings.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    No pending bookings
                  </p>
                ) : (
                  pendingBookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-bold text-lg text-gray-900">
                            {booking.vehicleId?.make} {booking.vehicleId?.model}
                          </h4>
                          <p className="text-sm text-gray-600">
                            Customer: {booking.userId?.name} (
                            {booking.userId?.email})
                          </p>
                        </div>
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
                          {booking.verificationStatus}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <p className="text-gray-600">
                            Pickup:{" "}
                            {new Date(booking.pickupDate).toLocaleDateString()}
                          </p>
                          <p className="text-gray-600">
                            Return:{" "}
                            {new Date(booking.returnDate).toLocaleDateString()}
                          </p>
                          <p className="text-gray-600">
                            Location: {booking.pickupLocationId?.name}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">
                            Total Days: {booking.totalDays}
                          </p>
                          <p className="font-semibold text-gray-900">
                            Total: ${booking.totalPrice}
                          </p>
                        </div>
                      </div>

                      {/* Customer Information */}
                      {booking.customerInfo && (
                        <div className="bg-gray-50 p-4 rounded-lg mb-4">
                          <h5 className="font-semibold text-gray-900 mb-2">
                            Customer Information
                          </h5>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <p>
                              <span className="font-medium">ID Type:</span>{" "}
                              {booking.customerInfo.idType}
                            </p>
                            <p>
                              <span className="font-medium">ID Number:</span>{" "}
                              {booking.customerInfo.idNumber}
                            </p>
                            <p>
                              <span className="font-medium">License:</span>{" "}
                              {booking.customerInfo.driverLicenseNumber}
                            </p>
                            <p>
                              <span className="font-medium">Expiry:</span>{" "}
                              {new Date(
                                booking.customerInfo.licenseExpiryDate
                              ).toLocaleDateString()}
                            </p>
                            <p>
                              <span className="font-medium">
                                Emergency Contact:
                              </span>{" "}
                              {booking.customerInfo.emergencyContact}
                            </p>
                            <p>
                              <span className="font-medium">
                                Emergency Phone:
                              </span>{" "}
                              {booking.customerInfo.emergencyPhone}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex space-x-4">
                        <button
                          onClick={() =>
                            handleVerifyBooking(
                              booking._id,
                              "Approved",
                              "Approved by admin"
                            )
                          }
                          className="flex items-center bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                        >
                          <FaCheckCircle className="mr-2" />
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            const notes = prompt("Rejection reason:");
                            if (notes)
                              handleVerifyBooking(
                                booking._id,
                                "Rejected",
                                notes
                              );
                          }}
                          className="flex items-center bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
                        >
                          <FaTimesCircle className="mr-2" />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* All Bookings Tab */}
            {selectedTab === "all" && (
              <div className="space-y-4">
                {bookings.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    No bookings yet
                  </p>
                ) : (
                  bookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-gray-900">
                            {booking.vehicleId?.make} {booking.vehicleId?.model}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {booking.userId?.name} -{" "}
                            {new Date(booking.pickupDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              booking.verificationStatus === "Approved"
                                ? "bg-green-100 text-green-800"
                                : booking.verificationStatus === "Rejected"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {booking.verificationStatus}
                          </span>
                          <p className="text-sm font-semibold text-gray-900 mt-2">
                            ${booking.totalPrice}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Vehicles Tab */}
            {selectedTab === "vehicles" && (
              <div>
                <div className="mb-6 flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Vehicle Management
                  </h3>
                  <button
                    onClick={() => setShowAddVehicleModal(true)}
                    className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
                  >
                    <FaPlus className="mr-2" />
                    Add New Vehicle
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vehicles.map((vehicle) => (
                    <div
                      key={vehicle._id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition"
                    >
                      <h4 className="font-bold text-gray-900">
                        {vehicle.make} {vehicle.model}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {vehicle.year} • {vehicle.category}
                      </p>
                      <p className="text-sm mt-2">
                        <span className="font-medium">Price:</span> $
                        {vehicle.pricing?.daily}/day
                      </p>
                      <div className="mt-3">
                        <span
                          className={`inline-block px-2 py-1 text-xs rounded-full font-semibold ${
                            vehicle.status === "Available"
                              ? "bg-green-100 text-green-800"
                              : vehicle.status === "Rented"
                                ? "bg-blue-100 text-blue-800"
                                : vehicle.status === "Maintenance"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                          }`}
                        >
                          {vehicle.status}
                        </span>
                      </div>

                      {/* Status Management Buttons */}
                      <div className="mt-4 space-y-2">
                        <p className="text-xs font-semibold text-gray-700 mb-1">
                          Change Status:
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() =>
                              handleVehicleStatusChange(
                                vehicle._id,
                                "Available"
                              )
                            }
                            disabled={vehicle.status === "Available"}
                            className={`text-xs px-2 py-1 rounded transition ${
                              vehicle.status === "Available"
                                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                                : "bg-green-600 text-white hover:bg-green-700"
                            }`}
                          >
                            Available
                          </button>
                          <button
                            onClick={() =>
                              handleVehicleStatusChange(vehicle._id, "Rented")
                            }
                            disabled={vehicle.status === "Rented"}
                            className={`text-xs px-2 py-1 rounded transition ${
                              vehicle.status === "Rented"
                                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                                : "bg-blue-600 text-white hover:bg-blue-700"
                            }`}
                          >
                            Rented
                          </button>
                          <button
                            onClick={() =>
                              handleVehicleStatusChange(
                                vehicle._id,
                                "Maintenance"
                              )
                            }
                            disabled={vehicle.status === "Maintenance"}
                            className={`text-xs px-2 py-1 rounded transition ${
                              vehicle.status === "Maintenance"
                                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                                : "bg-yellow-600 text-white hover:bg-yellow-700"
                            }`}
                          >
                            Maintenance
                          </button>
                          <button
                            onClick={() =>
                              handleVehicleStatusChange(
                                vehicle._id,
                                "Unavailable"
                              )
                            }
                            disabled={vehicle.status === "Unavailable"}
                            className={`text-xs px-2 py-1 rounded transition ${
                              vehicle.status === "Unavailable"
                                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                                : "bg-red-600 text-white hover:bg-red-700"
                            }`}
                          >
                            Unavailable
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Vehicle Modal */}
      <AddVehicleModal
        isOpen={showAddVehicleModal}
        onClose={() => setShowAddVehicleModal(false)}
        onSuccess={() => {
          fetchData();
          alert("Vehicle added successfully!");
        }}
      />
    </div>
  );
}

export default AdminDashboard;
