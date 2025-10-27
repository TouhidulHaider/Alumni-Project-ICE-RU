interface VerificationResult {
  isValid: boolean;
  reason?: string;
}

export const verifyUniId = (uniId: string, deptCode = "77"): VerificationResult => {
  const uniIdPattern = new RegExp(`^\\d{5}${deptCode}\\d{3}$`);

  // Validate university ID against the pattern
  const match = uniId.match(uniIdPattern);
  if (!match) {
    return {
      isValid: false,
      reason: `Invalid University ID.`,
    };
  }

  return {
    isValid: true,
    reason: "University ID is valid.",
  };
};

export const verifyUniEmail = (email: string, deptCode = "77") => {
  const emailPattern = new RegExp(`^s\\d{5}${deptCode}\\d{3}@ru\\.ac\\.bd$`);

  // Validate email against the university email pattern
  const match = email.match(emailPattern);
  if (!match) {
    return {
      isValid: false,
      reason: `Invalid email address. Must be a valid university email.`,
    };
  }

  return {
    isValid: true,
    reason: "Email is valid.",
  };
};

export const matchUniIdWithEmail = (uniId: string, email: string): VerificationResult => {
  const emailPattern = new RegExp(`^s${uniId}@ru\\.ac\\.bd$`);

  const isUniId = verifyUniId(uniId);
  if (!isUniId.isValid) {
    return {
      isValid: false,
      reason: isUniId.reason,
    };
  }
  const isUniEmail = verifyUniEmail(email);
  if (!isUniEmail.isValid) {
    return {
      isValid: false,
      reason: isUniEmail.reason,
    };
  }

  // Validate if the email matches the university ID
  const match = email.match(emailPattern);
  if (!match) {
    return {
      isValid: false,
      reason: `Email does not match the University ID.`,
    };
  }

  return {
    isValid: true,
    reason: "Email matches the University ID.",
  };
};
