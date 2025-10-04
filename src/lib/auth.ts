
"use server";

// This is a mock authentication service.
// In a real application, you would replace this with a proper authentication provider
// like Firebase Authentication, Auth.js, or Clerk.

// Mock database of users
const users = [
  { id: '1', name: 'Student', email: 'student@example.com', password: 'password123' },
];

const admin = {
  id: 'admin',
  password: 'adminpassword',
};

export async function handleLogin(formData: FormData) {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
  const email = formData.get('email');
  const password = formData.get('password');

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    // In a real app, you'd create a session cookie here.
    return { success: true, message: 'Login successful' };
  } else {
    return { success: false, message: 'Invalid email or password.' };
  }
}

export async function handleRegister(formData: FormData) {
  await new Promise(resolve => setTimeout(resolve, 500));
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (users.find(u => u.email === email)) {
    return { success: false, message: 'An account with this email already exists.' };
  }
  
  const newUser = { id: String(users.length + 1), name, email, password };
  users.push(newUser);
  
  console.log("Registered users:", users);
  
  return { success: true, message: 'Registration successful.' };
}

export async function handleAdminLogin(formData: FormData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const adminId = formData.get('adminId');
    const password = formData.get('password');

    if (adminId === admin.id && password === admin.password) {
        return { success: true, message: 'Admin login successful' };
    } else {
        return { success: false, message: 'Invalid admin ID or password.' };
    }
}
