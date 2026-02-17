import * as bcrypt from 'bcrypt';


export function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}


export async function hashPassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }
  
  export async function comparePasswords(plainTextPassword, hashedPassword) {
    return await bcrypt.compare(plainTextPassword, hashedPassword);
  }