const Organization = require('../models/Organization');
const User = require('../models/User');
const logger = require('../utils/logger');

// @desc    Get current organization profile
// @route   GET /api/v1/orgs/me
// @access  Private
const getMyOrg = async (req, res, next) => {
  try {
    const org = await Organization.findById(req.user.orgId);
    res.status(200).json({ success: true, data: org });
  } catch (error) {
    logger.error(`Error fetching organization: ${error.message}`);
    next(error);
  }
};

// @desc    Update organization settings
// @route   PUT /api/v1/orgs/me
// @access  Private (Org Admin only)
const updateOrg = async (req, res, next) => {
  try {
    const org = await Organization.findByIdAndUpdate(req.user.orgId, req.body, {
      new: true,
      runValidators: true
    });
    res.status(200).json({ success: true, data: org });
  } catch (error) {
    logger.error(`Error updating organization: ${error.message}`);
    next(error);
  }
};

// @desc    Get organization team members
// @route   GET /api/v1/orgs/members
// @access  Private
const getOrgMembers = async (req, res, next) => {
  try {
    const members = await User.find({ orgId: req.user.orgId }).select('-password');
    res.status(200).json({ success: true, count: members.length, data: members });
  } catch (error) {
    logger.error(`Error fetching organization members: ${error.message}`);
    next(error);
  }
};

// @desc    Invite team member
// @route   POST /api/v1/orgs/members/invite
// @access  Private (Org Admin only)
const inviteMember = async (req, res, next) => {
  try {
    const { email, name, role } = req.body;

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    // 2. Check Plan Limits
    const org = await Organization.findById(req.user.orgId);
    const currentMemberCount = await User.countDocuments({ orgId: req.user.orgId });

    if (currentMemberCount >= (org.limits?.userLimit || 2)) {
      return res.status(403).json({ 
        success: false, 
        message: `Plan limit reached. You can only have ${org.limits?.userLimit || 2} users on your current plan.` 
      });
    }

    // 3. Create User with role restriction
    const allowedRoles = ['admin', 'manager', 'telecaller'];
    const finalRole = allowedRoles.includes(role) ? role : 'telecaller';

    // In a real app, send an email with an invite link.
    const defaultPassword = `Welcome${Math.floor(Math.random() * 10000)}!`; 

    const user = await User.create({
      orgId: req.user.orgId,
      name,
      email,
      password: defaultPassword,
      role: finalRole,
      isVerified: true // Internal invites are auto-verified
    });

    // 4. Send Onboarding Email
    const { sendEmail } = require('../services/emailService');
    await sendEmail({
      email,
      subject: `You've been invited to ${org.name}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>Join your team on AI Deal Intel</h2>
          <p>${req.user.name} has invited you to join ${org.name} as a ${finalRole}.</p>
          <p><strong>Login Email:</strong> ${email}</p>
          <p><strong>Temporary Password:</strong> ${defaultPassword}</p>
          <p><a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/login" style="background: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Login Now</a></p>
          <p>Please change your password after logging in.</p>
        </div>
      `
    });

    res.status(201).json({ 
      success: true, 
      message: 'Invitation sent successfully.',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    logger.error(`Error inviting member: ${error.message}`);
    next(error);
  }
};

module.exports = { getMyOrg, updateOrg, getOrgMembers, inviteMember };
