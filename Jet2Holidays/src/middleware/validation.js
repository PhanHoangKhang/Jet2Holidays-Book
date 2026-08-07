import { body, validationResult } from 'express-validator';

// Email validation rules
export const emailValidation = body('email')
  .trim()
  .isEmail().withMessage('Please enter a valid email address')
  .normalizeEmail()
  .isLength({ max: 100 }).withMessage('Email must be less than 100 characters');

// Username validation rules
export const usernameValidation = body('username')
  .trim()
  .isLength({ min: 3, max: 30 }).withMessage('Username must be between 3 and 30 characters')
  .escape();

// Password validation rules
export const passwordValidation = body('password')
  .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
  .matches(/[0-9]/).withMessage('Password must contain at least one number')
  .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
  .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
  .matches(/^[^\s]+$/).withMessage('Password cannot contain spaces');

// Name validation rules
export const nameValidation = body('name')
  .optional()
  .trim()
  .isLength({ max: 100 }).withMessage('Name must be less than 100 characters')
  .escape();

// Description validation rules
export const descriptionValidation = body('description')
  .optional()
  .trim()
  .isLength({ max: 500 }).withMessage('Description must be less than 500 characters')
  .escape();

// Middleware to handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => err.msg).join(', ');
    
    // Render the appropriate page with errors
    const page = req.path.includes('signup') ? 'auth/signUp' : 
                 req.path.includes('login') ? 'auth/signIn' : 
                 'auth/account';
    
    return res.status(400).render(page, { 
      error: errorMessages,
      user: req.session?.user 
    });
  }
  next();
};

// Combined validation chains for common operations
export const signupValidation = [
  emailValidation,
  usernameValidation,
  passwordValidation,
  handleValidationErrors
];

export const loginValidation = [
  emailValidation,
  passwordValidation,
  handleValidationErrors
];

export const updateAccountValidation = [
  usernameValidation,
  nameValidation,
  descriptionValidation,
  handleValidationErrors
];
