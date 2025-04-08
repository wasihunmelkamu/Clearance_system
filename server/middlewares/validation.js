import {body} from 'express-validator';

export const registerUserMiddleware = [
    body('email').isEmail().withMessage('Must be a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('phone').optional({nullable:true}).isMobilePhone().withMessage('Enter avalid Phone number'),
    body('fname').isLength({ min: 2 }).withMessage('first name must be at least 1 characters long'),  
    body('sname').isLength({ min: 2 }).withMessage('middle name must be at least 1 characters long'),  
    body('lname').isLength({ min: 2 }).withMessage('last name must be at least 1 characters long'),  
    body('address').isLength({ min: 2 }).withMessage('address must be at least 1 characters long'),
    body('dept_id').isLength({min:1}).withMessage('Select a department please') 
]

export const registerAdminMiddleware = [
    body('username').isLength({min:4}).withMessage('Must be a unique username'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('staff_id').isInt().withMessage('select staff member'),  
    body('office_name').isLength({ min: 2 }).withMessage('office name must be selected first')  
]

