import Inquiry from '../models/inquiryModel.js';

export const createInquiry = async (req, res, next) => {
  try {
    const { fullName, email, phone, service, customService } = req.body;

    const inquiry = await Inquiry.create({
      fullName,
      email,
      phone,
      service,
      customService: service === 'other' ? customService : null,
    });

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    next(error);
  }
};
