import React from 'react';
import AuthLayout from './AuthShared';
import { FormField } from '../ui/FormField';
import { PasswordField } from '../ui/PasswordField';


const Login = () => (
  <AuthLayout
    title="Welcome back"
    subtitle="Sign in to manage your business queue."
    buttonLabel="Sign in"
    footerText="Don’t have an account?"
    footerLink="Create one"
    footerTo="/sign-up"
  >
    <FormField label="Email address" id="email" type="email" autoComplete="email" placeholder="you@business.com" />
    <PasswordField label="Password" id="password" autoComplete="current-password" placeholder="Enter your password" />
  </AuthLayout>
);

export default Login;
