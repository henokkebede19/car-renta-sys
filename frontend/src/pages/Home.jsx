import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  FaCar,
  FaShieldAlt,
  FaDollarSign,
  FaHeadset,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Rent Your Perfect
                <span className="block text-yellow-400">Car Today!</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Experience the freedom of the road with our premium fleet.
                Affordable prices, flexible terms, and excellent service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/vehicles"
                  className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Browse Vehicles
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-blue-900 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition shadow-lg"
                >
                  Get Started
                </Link>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400 rounded-3xl transform rotate-6 opacity-20"></div>
                <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20">
                  <FaCar className="text-9xl text-yellow-400 mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-600">
              We provide the best car rental experience in Ethiopia
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition">
                <FaCar className="text-4xl text-blue-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-xl font-bold mb-2">Premium Fleet</h3>
              <p className="text-gray-600">
                Wide selection of well-maintained vehicles
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600 transition">
                <FaDollarSign className="text-4xl text-green-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-xl font-bold mb-2">Best Prices</h3>
              <p className="text-gray-600">
                Competitive rates with no hidden fees
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 transition">
                <FaShieldAlt className="text-4xl text-purple-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-xl font-bold mb-2">Safe & Insured</h3>
              <p className="text-gray-600">All vehicles are fully insured</p>
            </div>

            <div className="text-center group">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-600 transition">
                <FaHeadset className="text-4xl text-orange-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Customer support available anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">Rent a car in 3 easy steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-2xl font-bold mb-3">Choose Your Car</h3>
              <p className="text-gray-600">
                Browse our fleet and select the perfect vehicle for your needs
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-2xl font-bold mb-3">Book & Verify</h3>
              <p className="text-gray-600">
                Submit your booking with required documents. Wait for admin
                approval
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-2xl font-bold mb-3">Pay & Drive</h3>
              <p className="text-gray-600">
                Once approved, choose your payment method and hit the road!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Flexible Payment Options
            </h2>
            <p className="text-xl text-gray-600">
              Pay your way with multiple payment methods
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl text-center shadow-lg">
              <h3 className="text-2xl font-bold mb-2">Telebirr</h3>
              <p className="text-orange-100">Mobile Payment</p>
            </div>
            <div className="bg-gradient-to-br from-blue-700 to-blue-800 text-white p-6 rounded-xl text-center shadow-lg">
              <h3 className="text-2xl font-bold mb-2">CBE Birr</h3>
              <p className="text-blue-100">Mobile Banking</p>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-6 rounded-xl text-center shadow-lg">
              <h3 className="text-2xl font-bold mb-2">E-Birr</h3>
              <p className="text-green-100">Digital Wallet</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6 rounded-xl text-center shadow-lg">
              <h3 className="text-2xl font-bold mb-2">Stripe</h3>
              <p className="text-purple-100">Card Payment</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of satisfied customers and rent your perfect car
            today
          </p>
          <Link
            to="/vehicles"
            className="inline-block bg-yellow-400 text-blue-900 px-10 py-4 rounded-lg text-xl font-bold hover:bg-yellow-300 transition shadow-xl"
          >
            View Our Fleet
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <FaCar className="text-3xl text-yellow-400" />
                <span className="text-2xl font-bold">CarRental</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner for car rentals in Ethiopia
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link to="/vehicles" className="hover:text-white">
                    Vehicles
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white">
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white">
                    Login
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@carrental.com</li>
                <li>Phone: +251 11 123 4567</li>
                <li>Addis Ababa, Ethiopia</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Payment Methods</h4>
              <p className="text-gray-400 text-sm">
                We accept Telebirr, CBE Birr, E-Birr, and Card payments
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 CarRental. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
