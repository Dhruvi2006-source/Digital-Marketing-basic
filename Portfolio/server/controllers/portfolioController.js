const Project = require('../models/Project.js');
const Experience = require('../models/Experience.js');
const Education = require('../models/Education.js');
const Service = require('../models/Service.js');
const Skill = require('../models/Skill.js');
const Message = require('../models/Message.js');
const { Resend } = require('resend');

// @desc    Get all portfolio data
// @route   GET /api/portfolio
// @access  Public
const getPortfolioData = async (req, res) => {
  try {
    const [projects, experiences, education, services, skills] = await Promise.all([
      Project.find().sort({ createdAt: -1 }).lean(),
      Experience.find().sort({ createdAt: -1 }).lean(),
      Education.find().sort({ createdAt: -1 }).lean(),
      Service.find().sort({ order: 1, createdAt: -1 }).lean(),
      Skill.find().lean()
    ]);

    res.status(200).json({
      success: true,
      data: {
        projects,
        experiences,
        education,
        services,
        skills
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Submit a contact message
// @route   POST /api/contact
// @access  Public
const submitContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Please provide all required fields",
        });
    }

    // Save to Database
    const newMessage = await Message.create({ name, email, message });

    // Try sending email notification via Resend
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to: "technicaldhruvi06@gmail.com",
        reply_to: email,
        subject: `New Portfolio Contact from ${name}`,
        html: `
          <h3>New Contact Message</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      });
    } catch (emailError) {
      console.error("Email sending via Resend failed:", emailError);
    }

    res.status(201).json({
      success: true,
      message: "Message sent successfully!",
      data: newMessage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};


module.exports = {
  getPortfolioData,
  submitContactMessage
};