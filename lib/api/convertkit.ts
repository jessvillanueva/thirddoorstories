interface ConvertKitResponse {
  subscription?: {
    id: number;
    state: string;
    email_address: string;
  };
  error?: string;
  message?: string;
}

export async function subscribeToNewsletter(email: string): Promise<{
  success: boolean;
  message: string;
}> {
  const apiKey = process.env.CONVERTKIT_API_KEY;
  const formId = process.env.CONVERTKIT_FORM_ID;

  if (!apiKey || !formId) {
    console.error('ConvertKit API credentials missing');
    return {
      success: false,
      message: 'Configuration error. Please contact support.',
    };
  }

  try {
    const response = await fetch(
      `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: apiKey,
          email: email,
        }),
      }
    );

    const data: ConvertKitResponse = await response.json();

    if (response.ok && data.subscription) {
      return {
        success: true,
        message: 'Thanks! Check your email to confirm your subscription.',
      };
    } else {
      console.error('ConvertKit API error:', data);
      return {
        success: false,
        message: data.message || 'Failed to subscribe. Please try again.',
      };
    }
  } catch (error) {
    console.error('ConvertKit subscription error:', error);
    return {
      success: false,
      message: 'Network error. Please try again later.',
    };
  }
}
