import nodemailer from 'nodemailer';
import { Email_Pass } from './env.js';


export const accountEmail = "ialiiijaz@gmail.com"

const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth:{
        user: accountEmail,
        pass: Email_Pass
    }
})
