
const handleApiError = (
  error,
  {
    setError,
    notify,
    fallbackMessage = 'Something went wrong. Please try again.',
  } = {}
) => {
  const responseData = error?.data;

  // Handle express-validator errors
  const validationErrors = responseData?.errors;

  if (Array.isArray(validationErrors) && validationErrors.length > 0) {
    let hasFieldError = false;

    validationErrors.forEach((item) => {
      if (item.path && typeof setError === 'function') {
        setError(item.path, {
          type: 'server',
          message: item.msg,
        });

        hasFieldError = true;
      }
    });

    // Show non-field validation errors through notification
    if (!hasFieldError && notify) {
      notify(responseData?.message || fallbackMessage);
    }

    return;
  }

  // Handle general API errors
  const message =
    responseData?.message ||
    error?.message ||
    fallbackMessage;

  if (notify) {
    notify(message);
  }
};

export default handleApiError;
