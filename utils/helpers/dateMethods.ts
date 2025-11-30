export const isDatePassed = (approveDate: string) => {
  const today = new Date();
  const inputDate = new Date(approveDate);
  today.setHours(0, 0, 0, 0);
  inputDate.setHours(0, 0, 0, 0);

  return inputDate >= today;
};
