

const UserMapper = (user)=>({
    _id:user._id,
    username:user.username,
    email:user.email,
    role:user.role,
    isActive:user.isActive,
    createdAt:user.createdAt,
    updatedAt:user.updatedAt
})

module.exports = UserMapper