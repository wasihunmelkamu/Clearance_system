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

export const clearedUserMiddleware = [
    body('fname').isLength({ min: 2 }).withMessage('first name must be at least 1 characters long'),  
    body('sname').isLength({ min: 2 }).withMessage('middle name must be at least 1 characters long'),  
    body('lname').isLength({ min: 2 }).withMessage('last name must be at least 1 characters long'),  
    body('position').isLength({ min: 2 }).withMessage('position must be at least 1 characters long'),  
    body('birth_date').isDate().withMessage('Enter valid birth date'),  
    body('employment_date').isDate().withMessage('Enter avalid date'),
    body('empployment_type').isLength({ min: 2 }).withMessage('choose the employment type whether it is permanent'),  
    body('salary').isInt().withMessage('salary must be at least 3 digits long'),  
    body('educational_level').isLength({ min: 2 }).withMessage('Enter the level of eduaction the staff had'),  
    body('education_field').isLength({ min: 2 }).withMessage('Choose the field of educational status'),  
    body('descipline').isBoolean().withMessage('choose if the staff issue with descipline'),  
    body('pension_number').isInt().withMessage('enter the exact pension number'),  
    body('nonused_breaks').isInt().withMessage('enter the number of dates of unused breaks'),  
    body('public_transport').isBoolean().withMessage('choose whether the staff used public transport'),  
    body('last_time_salary').isDate().withMessage('put the right time of last date the salary paid'),  
]

export const requestMiddleware = [
    body('current_position').isLength({ min: 2 }).withMessage('current position must be at least 1 characters long'),  
    body('reason').isLength({ min: 2 }).withMessage('choose the employment type whether it is permanent'),  
]