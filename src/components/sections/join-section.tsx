"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  initialJoinFormData,
  validateJoinForm,
  type FormErrors,
} from "@/lib/form";
import { courses } from "@/data/courses";
import type { JoinFormData } from "@/types/content";

const googleScriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ?? "";

export function JoinSection() {
  const [formData, setFormData] = useState<JoinFormData>(initialJoinFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const courseOptions = useMemo(
    () => courses.map((course) => course.title),
    [],
  );

  function updateField(field: keyof JoinFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const nextErrors = validateJoinForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!googleScriptUrl) {
      setSubmitError("尚未设定 Google Apps Script URL，请联系网站管理员。");
      return;
    }

    setIsSubmitting(true);

    try {
      // GitHub Pages 是静态环境，因此表单直接送到 Google Apps Script。
      await fetch(googleScriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          ...formData,
        }),
      });

      setFormData(initialJoinFormData);
      setIsSuccessOpen(true);
    } catch {
      setSubmitError("送出失败，请稍后再试，或直接联系基金会工作人员。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="join" className="bg-foundation-deep py-20 text-white sm:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foundation-gold">
            Join Us
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            留下资料，开启你的国际科研学习路径
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
            请填写基本资料与感兴趣的课程方向，基金会将根据你的需求安排后续联系与课程说明。
          </p>

          <div className="mt-10 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["01", "填写资料"],
              ["02", "顾问联系"],
              ["03", "确认学习方向"],
            ].map(([step, label]) => (
              <div key={step} className="flex items-center gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-sm font-semibold text-foundation-gold">
                  {step}
                </span>
                <span className="text-sm font-semibold text-white/85">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white p-5 text-foundation-ink shadow-soft sm:p-8"
        >
          <div className="mb-8 border-b border-stone-200 pb-6">
            <p className="text-sm font-semibold text-foundation-copper">
              Consultation Form
            </p>
            <h3 className="mt-2 text-2xl font-semibold">课程咨询表</h3>
            <p className="mt-3 text-sm leading-7 text-foundation-muted">
              星号栏位为必填。资料仅用于课程咨询与基金会联系。
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="姓名" error={errors.name} required>
              <input
                className="field-input"
                value={formData.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="请输入姓名"
              />
            </Field>

            <Field label="手机号码" error={errors.phone} required>
              <input
                className="field-input"
                value={formData.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="请输入手机号码"
              />
            </Field>

            <Field label="电子邮件" error={errors.email} required>
              <input
                className="field-input"
                type="email"
                value={formData.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="name@example.com"
              />
            </Field>

            <Field label="年龄" error={errors.age}>
              <input
                className="field-input"
                inputMode="numeric"
                value={formData.age}
                onChange={(event) => updateField("age", event.target.value)}
                placeholder="例如：28"
              />
            </Field>

            <Field label="居住地区">
              <input
                className="field-input"
                value={formData.region}
                onChange={(event) => updateField("region", event.target.value)}
                placeholder="例如：上海、北京、深圳"
              />
            </Field>

            <Field label="目前职业">
              <input
                className="field-input"
                value={formData.occupation}
                onChange={(event) =>
                  updateField("occupation", event.target.value)
                }
                placeholder="例如：学生、工程师、家长"
              />
            </Field>

            <Field label="是否有相关经验">
              <select
                className="field-input"
                value={formData.experience}
                onChange={(event) =>
                  updateField("experience", event.target.value)
                }
              >
                <option value="">请选择</option>
                <option value="无相关经验">无相关经验</option>
                <option value="有基础了解">有基础了解</option>
                <option value="已有学习或项目经验">已有学习或项目经验</option>
              </select>
            </Field>

            <Field label="想学习的课程">
              <select
                className="field-input"
                value={formData.course}
                onChange={(event) => updateField("course", event.target.value)}
              >
                <option value="">请选择课程方向</option>
                {courseOptions.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="备注">
            <textarea
              className="field-input min-h-32 resize-y"
              value={formData.note}
              onChange={(event) => updateField("note", event.target.value)}
              placeholder="可补充你的学习目标、目前情况或希望咨询的问题"
            />
          </Field>

          {submitError ? (
            <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 w-full rounded-full bg-foundation-green px-6 py-4 text-sm font-semibold text-white transition hover:bg-foundation-deep disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "送出中..." : "送出资料"}
          </button>
        </form>
      </div>

      {isSuccessOpen ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-foundation-ink/70 px-5"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-7 text-foundation-ink shadow-soft">
            <p className="section-eyebrow">Submitted</p>
            <h3 className="mt-3 text-2xl font-semibold">感谢您的填写</h3>
            <p className="mt-4 text-sm leading-7 text-foundation-muted">
              基金会将于近期与您联系。
            </p>
            <button
              type="button"
              onClick={() => setIsSuccessOpen(false)}
              className="mt-7 w-full rounded-full bg-foundation-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-foundation-deep"
            >
              我知道了
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

type FieldProps = {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
};

function Field({ label, error, required, children }: FieldProps) {
  return (
    <label className="mt-5 block first:mt-0">
      <span className="field-label">
        {label}
        {required ? <span className="text-red-600"> *</span> : null}
      </span>
      {children}
      {error ? <span className="field-error">{error}</span> : null}
    </label>
  );
}
