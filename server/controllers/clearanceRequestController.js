import { validationResult } from "express-validator";
import { Admin } from "../models/admin.js";
import { Request} from "../models/clearanceRequest.js";
import { clearedStaff } from "../models/clearedStaff.js";
import nodemailer from 'nodemailer';
import { User } from "../models/staff.js";
import {createStatus} from "../controllers/statusController.js";
import { Record } from "../models/record.js";
import { Status } from "../models/status.js";
     
const transporter = nodemailer.createTransport({
          service:'Gmail',
          auth:{user:process.env.AUTH_USER,pass:process.env.AUTH_PASS}
      });

export const displayRequestByDept = async(req,res)=>{

  try {
    const {dept_id} = await Admin.findForRequest(req.admin.id);
    const request= await Request.findByDept(dept_id);
    return res.status(200).json(request);

} catch (error) {
    res.status(500).json({ message: error.message });
}

}

    export const displayRequestVice=async(req,res)=>{
    try {
    const request= await Request.findForVice();
    return res.status(200).json({ request });
    
    } catch (error) {clearedStaff
    res.status(500).json({ message: error.message });
    }
    
    }

    export const displayRequestHR=async(req,res)=>{
    try {
      const request= await Request.findForHR();
      return res.status(200).json({ request });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
    }

    export const requestForVice=async(req,res)=>{
    try {
      const request= await Request.findViceHR();
      return res.status(200).json({ request });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
    }

    export const requestForHead=async(req,res)=>{
    try {
      const request= await Request.findDeptHR();
      return res.status(200).json({ request });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
    }

export const createRequest= async(req,res)=>{
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
  }
  const{id, dept_id} = req.user
    const {position,universityCommittees,committees,unfinishedWork,reason, other_comment} = req.body 
    const committee = Object.entries(committees)
  .filter(([key, value]) => value === true)
  .map(([key]) => key)
  .join(', ');
  try {
    const request = await Request.createRequest(id,new Date(),dept_id,position,committee,universityCommittees,unfinishedWork,reason, other_comment)
    return res.status(200).json({ message:"successfull" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
    
}


export const updateRequestDept=async(req,res)=>{
const {staff_id, status} =req.body
  try {
    await Request.updateRequestDept(staff_id); 
    await sendemail(req,res,staff_id);
    return res.status(200).json({message: "successfully updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  } 
}

export const rejectRequestDept=async(req,res)=>{
const {staff_id, status, other_comment=null} =req.body
  try {
    await reject(req,res, staff_id, 'status','isapprovedbydept','Rejected',other_comment);
    return res.status(200).json({message: "successfully Rejected" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  } 
}

export const updateRequestVice=async(req,res)=>{
  let {staff_id, action, other_comment=null} =req.body
  if(action=='approve'){
    try {
      const request=await Request.updateRequestVice(new Date(),staff_id) 
      const staff= await User.findById(staff_id);
          const admins =  await Admin.findByRole('office');
          let rows=[];
              try {
                  const rows = [];
                  for (const admin of admins) {
                      const isAcademic = staff.is_academic;
                      const officeTypeCheck = isAcademic ? admin.office_type !== 'staff_only' : admin.office_type !== 'academic_only';
                                  
                      if (officeTypeCheck) {
                          const status = (await Record.findIdRecord(admin.id, staff.id)).length ? 'pending' : 'completed';                    
                          const row = [status, staff.id, admin.id];
                          rows.push(row);
                      }
                  }
                  await Status.createStatus(rows);
      await sendemail(req,res,staff_id);
      return res.status(200).json({ message:"successfully Approved"});
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
catch (error) {
      res.status(500).json({ message: error.message });}
    }
  else{
    await reject(req,res, staff_id, 'status_vice','isapprovedbyvice','Rejected',other_comment);
}
}

async function reject(req, res,staff_id,status, approvedby, action, other_comment){
    try{
     other_comment = other_comment || "Unfortunately no particular reason"; 
      const adminemail = await Admin.findForAdmin(req.admin.id);
      const {fname, lname, sname, email} =await User.findById(staff_id);
      await Request.rejectRequest(staff_id,status, approvedby, action, other_comment);
      const {dept_name} = await Admin.findForRequest(req.admin.id);
          const Link = `http://localhost:${process.env.PORT}/login`;
    try{
        await transporter.sendMail({
            from:process.env.AUTH_USER,
            to:email,
            subject:"Update on your Clearance Request",
            html:`<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
    }
    .container {
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      max-width: 600px;
      margin: auto;
    }
    .footer {
      margin-top: 20px;
      font-size: 0.9em;
      color: #555;
    }
    a {
      color: #1a73e8;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <div class="container">
    <p>Dear ${fname} ${lname} ${sname},</p>

    <p>I hope this message finds you well.</p>

    <p>
      After reviewing your clearance application and associated records, I regret to inform you that your request for clearance from the <strong>${dept_name}</strong> cannot be approved at this time.
    </p>

    <p><strong>Reason:</strong> ${other_comment}</p>

    <p>
      We advise you to address the noted issue(s) as soon as possible and reinitiate the clearance process once the matter has been resolved. Should you have any questions or require further clarification, please do not hesitate to contact the department office.
    </p>

    <p class="footer">
      <strong>Contact us:</strong><br>
      Location: ${req.admin.location}<br>
      Email: <a href="mailto:${adminemail.email}">${adminemail.email}</a>
    </p>

    <p class="footer">
      For more information, please visit our 
      <a href="${Link}" target="_blank">clearance portal</a>.
    </p>

    <p>Sincerely,<br>
</p>
  </div>
</body>
</html>
`
      });
      }
    catch(err){
        res.json({message:err.message});
    }
    } catch(err){
      res.json({message:err.message})
    }
  }
// export const deleteRequest=async(req,res)=>{
    
//     try {

//     const record=await Record.deleteRecord(req.params.id) 
//     return res.status(200).json({ message:"deleted successfully"});

//     } catch (error) {
//     res.status(500).json({ message: error.message });
//     }
    
//     }


async function sendemail (req,res,staff_id){
      const adminemail = await Admin.findForAdmin(req.admin.id);
      const {fname, sname , lname, email} =await User.findById(staff_id);
      const Link = `http://localhost:${process.env.PORT}/login`;
      const {dept_name} = await Admin.findForRequest(req.admin.id);

   try{
        await transporter.sendMail({
            from:process.env.AUTH_USER,
            to:email,
            subject:"Update on your Clearance Request",
            html:`<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
    }
    .container {
      padding: 20px;
      border: 1px solid #c8e6c9;
      border-radius: 8px;
      background-color: #e8f5e9;
      max-width: 600px;
      margin: auto;
    }
    .footer {
      margin-top: 20px;
      font-size: 0.9em;
      color: #555;
    }
    a {
      color: #2e7d32;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <div class="container">
    <p>Dear ${fname} ${lname} ${sname},</p>

    <p>I hope this message finds you well.</p>

    <p>
      I am pleased to inform you that your request for clearance from the 
      <strong>${dept_name}</strong> has been <strong>approved</strong> after a thorough review of your records and application.
    </p>

    <p>
      You may now proceed with the next steps in administrative process. If there are any remaining steps or documents to be submitted at the institutional level, please ensure they are completed promptly.
    </p>

    <p class="footer">
      <strong>Contact us:</strong><br>
      Location: ${req.admin.location}<br>
      Email: <a href="mailto:${adminemail.email}">${adminemail.email}</a>
    </p>

    <p class="footer">
      For further information on your clearance confirmation, please visit our 
      <a href="${Link}" target="_blank">clearance portal</a>.
    </p>

    <p>Sincerely,<br>
    Head of Department</p>
  </div>
</body>
</html>
`
        }); 
      }
    catch(err){
        res.json({message:err.message});
    }
}