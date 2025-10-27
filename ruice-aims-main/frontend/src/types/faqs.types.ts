export type FaqType = {
  id: string;
  question: string;
  answer: string;
  icon: {
    public_id: string;
    url: string;
  };
};

export type FaqResponseType = {
  success: boolean;
  message: string;
  faqs: FaqType[];
};
