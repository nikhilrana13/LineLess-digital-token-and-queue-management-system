import React from 'react'
import AuthLayout from './AuthShared'
import { FormField } from '../ui/FormField'
import { PasswordField } from '../ui/PasswordField'
import { useForm } from 'react-hook-form'
import { useLoginUserMutation } from '@/redux/api/AuthApi'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { SetUser } from '@/redux/AuthSlice'
import { useNavigate } from 'react-router-dom'
import handleApiError from '@/utils/handleApiError'

const Login = () => {
  const [LoginUser,{isLoading}] = useLoginUserMutation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {register,handleSubmit,setError,formState: { errors }} = useForm()

  const onSubmit = async(data) => {
    const formdata = {
      email: data.email,
      password: data.password
    }
    try {
        const response = await LoginUser(formdata).unwrap()
        toast.success(response?.message)
        const user = response?.data?.user 
        const token = response?.data?.token
        dispatch(SetUser(user)) 
        localStorage.setItem('token',token)
        if(!user.isActive){
           navigate("/onboarding")
        }else{
          navigate("/dashboard")
        }
    } catch (error) {
      console.error("Failed to Login",error)
      handleApiError(error, {
            setError,
            notify: toast.error,
            fallbackMessage: 'Login failed. Please try again.'
      })
    }
  }
  return (
    <AuthLayout
      title='Welcome back'
      subtitle='Sign in to manage your business queue.'
      buttonLabel='Sign in'
      footerText='Don’t have an account?'
      footerLink='Create one'
      footerTo='/sign-up'
      onSubmit={handleSubmit(onSubmit)}
      loading={isLoading}
    >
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
        autoComplete='current-password'
        placeholder='Enter your password'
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

export default Login
