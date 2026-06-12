import type { JoinFormData } from "@/types/content";

export type FormErrors = Partial<Record<keyof JoinFormData, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const initialJoinFormData: JoinFormData = {
  name: "",
  phone: "",
  email: "",
  age: "",
  region: "",
  occupation: "",
  experience: "",
  course: "",
  note: "",
};

export function validateJoinForm(data: JoinFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = "请输入姓名";
  }

  if (!data.phone.trim()) {
    errors.phone = "请输入手机号码";
  }

  if (!data.email.trim()) {
    errors.email = "请输入电子邮件";
  } else if (!emailPattern.test(data.email)) {
    errors.email = "请输入正确的电子邮件格式";
  }

  if (data.age.trim() && Number.isNaN(Number(data.age))) {
    errors.age = "年龄需为数字";
  }

  return errors;
}
