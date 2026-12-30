import { SetUser } from "@/redux/AuthSlice"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { useLogoutUserMutation } from "@/redux/api/AuthApi"
import handleApiError from "@/utils/handleApiError"

const useLogout = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [logoutUser, { isLoading }] = useLogoutUserMutation()
    
    const handleLogout = async () => {
        try {
            const response = await logoutUser().unwrap()
            toast.success(response?.message || "Logged out successfully")
            localStorage.removeItem("token")
            dispatch(SetUser(null))
            navigate("/", { replace: true })
        } catch (error) {
            handleApiError(error, {
                notify: toast.error,
                fallbackMessage: "Logout failed. Please try again.",
            })
        }
    }
    return { handleLogout, loading: isLoading }
}

export default useLogout;
