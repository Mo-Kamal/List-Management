export type Item = {
  id: string;
  title: string;
  subtitle: string;
  dateCreated: string;
};

export type ItemFormData = {
  title: string;
  subtitle: string;
};

export type ItemErrors = {
  title?: string;
  subtitle?: string;
};
