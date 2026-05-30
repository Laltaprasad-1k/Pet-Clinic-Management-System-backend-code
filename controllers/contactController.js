
import Contact from "../models/Contact.js";

export const createMessage = async (
  req,
  res
) => {
  try {
    const {
      fullName,
      email,
      phoneNumber,
      subject,
      role,
      message,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phoneNumber ||
      !subject ||
      !role ||
      !message
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const contact =
      await Contact.create({
        fullName,
        email,
        phoneNumber,
        subject,
        role,
        message,
      });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMessages = async (
  req,
  res
) => {
  try {
    const messages =
      await Contact.find().sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};