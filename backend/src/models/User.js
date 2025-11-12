const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const driverLicenseSchema = new mongoose.Schema({
  number: String,
  expiryDate: Date,
  issuingCountry: String,
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  phone: String,
  role: { type: String, enum: ['Customer', 'Agent', 'Admin'], default: 'Customer' },
  driverLicense: driverLicenseSchema,
  emailVerified: { type: Boolean, default: false },
  resetToken: String,
  resetTokenExpiry: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', userSchema);