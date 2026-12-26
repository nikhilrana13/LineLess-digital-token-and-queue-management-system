import React from 'react';
import AuthLayout from './AuthShared';
import { FormField } from '../ui/FormField';
import { PasswordField } from '../ui/PasswordField';


const SignUp = () => (
  <AuthLayout
    title="Create your account"
    subtitle="Start managing your business queue with Lineless."
    buttonLabel="Create account"
    footerText="Already have an account?"
    footerLink="Sign in"
    footerTo="/"
  >
    <FormField label="Username" id="username" autoComplete="username" placeholder="Choose a username" />
    <FormField label="Email address" id="email" type="email" autoComplete="email" placeholder="you@business.com" />
    <PasswordField label="Password" id="password" autoComplete="new-password" placeholder="Create a password" />
    <PasswordField label="Confirm password" id="confirmPassword" autoComplete="new-password" placeholder="Re-enter your password" />
  </AuthLayout>
);

export default SignUp;
