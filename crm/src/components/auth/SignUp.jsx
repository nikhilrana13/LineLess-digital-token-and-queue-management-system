import React from 'react'
import AuthLayout from './AuthShared'
import { FormField } from '../ui/FormField'
import { PasswordField } from '../ui/PasswordField'
import { useForm } from 'react-hook-form'
import { useRegisterUserMutation } from '@/redux/api/AuthApi'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import handleApiError from '@/utils/handleApiError'

const SignUp = () => {
  const [RegisterUser, { isLoading }] = useRegisterUserMutation()
  const navigate = useNavigate()
  const {register,handleSubmit,setError,formState: { errors }} = useForm()

  const onSubmit = async data => {
    const formdata = {
      username: data.username,
      email: data.email,
      password: data.password
    }
    try {
      const response = await RegisterUser(formdata).unwrap()
        toast.success(response?.message)
        navigate('/')
    } catch (error) {
      console.error('Failed to Regitser User', error)
      handleApiError(error, {
        setError,
        notify: toast.error,
        fallbackMessage: 'Registration failed. Please try again.'
      })
    }
  }
  return (
    <AuthLayout
      title='Create your account'
      subtitle='Start managing your business queue with Lineless.'
      buttonLabel='Create account'
      footerText='Already have an account?'
      footerLink='Sign in'
      footerTo='/'
      onSubmit={handleSubmit(onSubmit)}
      loading={isLoading}
    >
      <FormField
        label='Username'
        id='username'
        autoComplete='username'
        placeholder='Choose a username'
        {...register('username', {
          required: 'Username is required',
          minLength: {
            value: 6,
            message: 'Username must be between 6 and 50 characters long'
          },
          maxLength: {
            value: 50,
            message: 'Username cannot exceed 50 characters'
          },
          setValueAs: value => value.trim().toLowerCase()
        })}
        error={errors.username?.message}
      />
      <FormField
        label='Email address'
        id='email'
        type='email'
        autoComplete='email'
        placeholder='you@business.com'
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please provide a valid email address'
          },
          setValueAs: value => value.trim().toLowerCase()
        })}
        error={errors.email?.message}
      />
      <PasswordField
        label='Password'
        id='password'
        autoComplete='new-password'
        placeholder='Create a password'
        {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 6,
            message: 'Password must be at least 6 characters long'
          }
        })}
        error={errors.password?.message}
      />
    </AuthLayout>
  )
}

export default SignUp
