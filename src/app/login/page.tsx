
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { handleLogin, handleAdminLogin, handleRegister } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('user-login');

  const onUserSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await handleLogin(formData);
    if (result.success) {
      toast({ title: 'Login Successful', description: `Welcome back!` });
      router.push('/dashboard');
    } else {
      toast({ variant: 'destructive', title: 'Login Failed', description: result.message });
    }
  };
  
  const onRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
     const result = await handleRegister(formData);
    if (result.success) {
      toast({ title: 'Registration Successful', description: 'You can now log in.' });
      setActiveTab('user-login');
    } else {
      toast({ variant: 'destructive', title: 'Registration Failed', description: result.message });
    }
  };

  const onAdminSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await handleAdminLogin(formData);
    if (result.success) {
      toast({ title: 'Admin Login Successful', description: 'Welcome, Admin!' });
      router.push('/admin');
    } else {
      toast({ variant: 'destructive', title: 'Admin Login Failed', description: result.message });
    }
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="user-login">User</TabsTrigger>
          <TabsTrigger value="admin-login">Admin</TabsTrigger>
        </TabsList>

        {/* User Login and Registration Tab */}
        <TabsContent value="user-login">
            <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>
                <TabsContent value="login">
                    <Card>
                    <CardHeader>
                        <CardTitle>User Login</CardTitle>
                        <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={onUserSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" placeholder="student@example.com" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" name="password" type="password" required />
                        </div>
                        <Button type="submit" className="w-full">Login</Button>
                        </form>
                    </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="register">
                    <Card>
                    <CardHeader>
                        <CardTitle>User Registration</CardTitle>
                        <CardDescription>Create a new account to get started.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={onRegisterSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="reg-name">Full Name</Label>
                            <Input id="reg-name" name="name" type="text" placeholder="John Doe" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reg-email">Email</Label>
                            <Input id="reg-email" name="email" type="email" placeholder="student@example.com" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reg-password">Password</Label>
                            <Input id="reg-password" name="password" type="password" required />
                        </div>
                        <Button type="submit" className="w-full">Register</Button>
                        </form>
                    </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </TabsContent>

        {/* Admin Login Tab */}
        <TabsContent value="admin-login">
          <Card>
            <CardHeader>
              <CardTitle>Admin Login</CardTitle>
              <CardDescription>Enter admin credentials to access the admin dashboard.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={onAdminSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-id">Admin ID</Label>
                  <Input id="admin-id" name="adminId" placeholder="admin" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <Input id="admin-password" name="password" type="password" required />
                </div>
                <Button type="submit" className="w-full">Login as Admin</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
