const User = require('../models/User');
const Organization = require('../models/Organization');
const { generateToken, generateRefreshToken } = require('../utils/token');
const logger = require('../utils/logger');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const crypto = require('crypto');
const { sendEmail } = require('../services/emailService');

// @desc    Register new organization and admin user
// @route   POST /api/v1/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { orgName, name, email, password } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // 1. Create Organization
    const organization = await Organization.create({
      name: orgName,
      subscriptionPlan: 'free',
      limits: {
        userLimit: 2,
        leadLimit: 10,
        automationAccess: false,
        modulesEnabled: ['crm', 'dashboard']
      }
    });

    const orgId = organization._id;

    // 2. Generate Verification Token
    const verificationToken = crypto.randomBytes(20).toString('hex');
    const verificationTokenExpire = Date.now() + 24 * 60 * 60 * 1000; // 24 hours

    // 3. Create User as admin
    const user = await User.create({
      orgId,
      name,
      email,
      password,
      role: 'admin',
      isVerified: false,
      verificationToken,
      verificationTokenExpire
    });

    // 4. Send Verification Email
    const verifyUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify-email?token=${verificationToken}`;
    
    await sendEmail({
      email: user.email,
      subject: 'Verify your account - AI Deal Intel',
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>Welcome to AI Deal Intel!</h2>
          <p>Please click the button below to verify your email and activate your trial.</p>
          <a href="${verifyUrl}" style="background: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a>
          <p>If the button doesn't work, copy this link: ${verifyUrl}</p>
        </div>
      `
    });

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please check your email to verify your account.'
    });
  } catch (error) {
    logger.error(`Registration Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server error during registration' });
  }
};

// @desc    Verify email address
// @route   POST /api/v1/auth/verify-email
// @access  Public
const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body;

    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpire: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired verification token' });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpire = undefined;
    await user.save({ validateBeforeSave: false });

    // Send Onboarding Email
    await sendEmail({
      email: user.email,
      subject: 'Account Activated - AI Deal Intel',
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>Your account is now active!</h2>
          <p>Thank you for choosing AI Deal Intel. Your 14-day trial has been activated.</p>
          <p><strong>Dashboard Link:</strong> <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/">Go to Dashboard</a></p>
          <p>Start by connecting your website or adding your first deal.</p>
        </div>
      `
    });

    res.status(200).json({ success: true, message: 'Email verified successfully. You can now login.' });
  } catch (error) {
    logger.error(`Verification Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server error during verification' });
  }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Check for user
    const user = await User.findOne({ email }).select('+password +refreshToken');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check if verified
    if (!user.isVerified) {
      return res.status(401).json({ success: false, message: 'Please verify your email to login' });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Get Organization Details
    const organization = await Organization.findById(user.orgId);

    // Save new refresh token
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    user.password = undefined;

    res.status(200).json({
      success: true,
      data: {
        user,
        organization,
        token,
        refreshToken
      }
    });
  } catch (error) {
    logger.error(`Login Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

// @desc    Refresh token
// @route   POST /api/v1/auth/refresh
// @access  Public
const refreshToken = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(401).json({ success: false, message: 'No refresh token provided' });

    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'refresh_secret');
    const user = await User.findById(decoded.id).select('+refreshToken');

    if (!user || user.refreshToken !== token) {
      return res.status(403).json({ success: false, message: 'Invalid refresh token' });
    }

    const newToken = generateToken(user._id);
    const newRefreshToken = generateRefreshToken(user._id);

    user.refreshToken = newRefreshToken;
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      token: newToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    res.status(403).json({ success: false, message: 'Invalid or expired refresh token' });
  }
};

// @desc    Get current logged in user & organization
// @route   GET /api/v1/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const organization = await Organization.findById(user.orgId);

    res.status(200).json({
      success: true,
      data: {
        user,
        organization
      }
    });
  } catch (error) {
    logger.error(`GetMe Error: ${error.message}`);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { register, login, refreshToken, verifyEmail, getMe };
