export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  confirmEmail: string;
  question: string;
}

export const validateEmailMatch = (email: string, confirmEmail: string): boolean => {
  return email === confirmEmail;
};

export const validateForm = (formData: FormData): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!formData.firstName.trim()) {
    errors.push('First name is required');
  }

  if (!formData.lastName.trim()) {
    errors.push('Last name is required');
  }

  if (!formData.email.trim()) {
    errors.push('Email is required');
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!formData.confirmEmail.trim()) {
    errors.push('Confirm email is required');
  } else if (!validateEmailMatch(formData.email, formData.confirmEmail)) {
    errors.push('Email addresses do not match');
  }

  if (!formData.question.trim()) {
    errors.push('Your question is required');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
