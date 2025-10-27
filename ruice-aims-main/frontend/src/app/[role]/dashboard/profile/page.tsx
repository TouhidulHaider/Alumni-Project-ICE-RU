"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { toast } from "sonner";

import { fetchProfile, updateProfileThunk } from "@/lib/redux/features/profile/profileThunks";
import type { AppDispatch, RootState } from "@/lib/redux/store";
import { profileSchema, type ProfileFormValues } from "@/schemas/profile";
import Loading from "@/app/loading";

import { uploadToCloudinary } from "@/lib/handleImageUpload";

const Input = ({
  label,
  id,
  type = "text",
  register,
  disabled = false,
  error,
  className = "",
}: {
  label: string;
  id: keyof ProfileFormValues | string;
  type?: string;
  register: any;
  disabled?: boolean;
  error?: string;
  className?: string;
}) => (
  <div className={`w-full ${className}`}>
    <label
      htmlFor={id}
      className={`block mb-1 text-sm font-medium text-gray-700 ${error ? "text-red-600" : ""}`}
    >
      {label}
    </label>
    <input
      id={id}
      type={type}
      disabled={disabled}
      {...register(id)}
      className={`block w-full rounded-lg border px-3 py-2 text-sm
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        ${error ? "border-red-500" : "border-gray-300 hover:border-gray-400"}
        ${disabled ? "bg-gray-50 cursor-not-allowed" : "bg-white"}
        transition-colors duration-200
      `}
      placeholder=""
    />
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

const Textarea = ({
  label,
  id,
  register,
  rows = 3,
  error,
  className = "",
}: {
  label: string;
  id: keyof ProfileFormValues | string;
  register: any;
  rows?: number;
  error?: string;
  className?: string;
}) => (
  <div className={`w-full ${className}`}>
    <label
      htmlFor={id}
      className={`block mb-1 text-sm font-medium text-gray-700 ${error ? "text-red-600" : ""}`}
    >
      {label}
    </label>
    <textarea
      id={id}
      rows={rows}
      {...register(id)}
      className={`block w-full rounded-lg border px-3 py-2 text-sm resize-none
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        ${error ? "border-red-500" : "border-gray-300 hover:border-gray-400"}
        transition-colors duration-200
      `}
      placeholder=""
    />
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, status, error } = useSelector((state: RootState) => state.userProfile);

  // Keep avatar info in state to avoid resetting to null on updates
  const [avatar, setAvatar] = useState<{ url: string; public_id: string } | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      uniId: "",
      email: "",
      phoneNo: "",
      graduationYear: "",
      batchNo: "",
      session: "",
      bio: "",
      experiences: [],
      socialLinks: {
        linkedin: "",
        github: "",
        twitter: "",
        facebook: "",
        whatsapp: "",
        portfolio: "",
      },
    },
  });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control,
    name: "experiences",
  });

  // On profile load, reset form and set avatar state & preview
  useEffect(() => {
    dispatch(fetchProfile())
      .unwrap()
      .then((profileData) => {
        if (profileData) {
          const defaultValues = {
            fullName: profileData.fullName || "",
            uniId: profileData.uniId || "",
            email: profileData.email || "",
            phoneNo: profileData.phoneNo || "",
            graduationYear: profileData.graduationYear || "",
            batchNo: profileData.batchNo || "",
            session: profileData.session || "",
            bio: profileData.bio || "",
            experiences: profileData.experiences?.length
              ? profileData.experiences.map((exp) => ({
                  companyName: exp.companyName || "",
                  designation: exp.designation || "",
                  startDate: exp.startDate
                    ? new Date(exp.startDate).toISOString().split("T")[0]
                    : "",
                  endDate: exp.endDate ? new Date(exp.endDate).toISOString().split("T")[0] : "",
                  description: exp.description || "",
                  isCurrent: exp.isCurrent || false,
                }))
              : [],
            socialLinks: {
              linkedin: profileData.socialLinks?.linkedin || "",
              github: profileData.socialLinks?.github || "",
              twitter: profileData.socialLinks?.twitter || "",
              facebook: profileData.socialLinks?.facebook || "",
              whatsapp: profileData.socialLinks?.whatsapp || "",
              portfolio: profileData.socialLinks?.portfolio || "",
            },
            avatar: profileData.avatar || null,
          };

          reset(defaultValues);
          setAvatar(profileData.avatar || null);
          setPreview(profileData.avatar?.url || null);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch profile:", error);
        toast.error("Failed to load profile data");
      })
      .finally(() => {
        setInitialLoading(false);
      });
  }, [dispatch, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data: ProfileFormValues) => {
    try {
      let uploadedAvatar = avatar;

      if (avatarFile) {
        setUploadingImage(true);
        const avatarData = await uploadToCloudinary(avatarFile);
        setUploadingImage(false);
        uploadedAvatar = { url: avatarData.url, public_id: avatarData.public_id };
        setAvatar(uploadedAvatar);
        setAvatarFile(null);
      }

      const updateData = {
        ...user,
        ...data,
        avatar: uploadedAvatar,
      };

      const res = await dispatch(updateProfileThunk(updateData));

      if (res.meta.requestStatus === "fulfilled") {
        toast.success("Profile updated successfully");
      } else {
        toast.error(res.payload || "Failed to update profile");
      }
    } catch (uploadError) {
      setUploadingImage(false);
      toast.error("Image upload failed. Please try again.");
    }
  };

  if (initialLoading) return <Loading />;

  return (
    <section className="w-full mx-auto p-4 sm:p-6 lg:p-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Profile Settings</h1>
          <p className="mt-2 text-gray-600">Update your personal and professional information</p>
        </div>

        <div className="flex justify-center mt-6">
          <button
            type="button"
            onClick={() => document.getElementById("avatarInput")?.click()}
            className="w-28 h-28 rounded-full border-2 border-dashed border-gray-300 bg-gray-100 cursor-pointer hover:shadow-lg transition-all duration-200 flex items-center justify-center overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Upload profile picture"
          >
            {preview ? (
              <Image
                src={preview}
                alt="Profile Picture Preview"
                width={112}
                height={112}
                className="object-cover w-full h-full rounded-full"
              />
            ) : (
              <span className="text-gray-400 text-sm select-none">Click to upload</span>
            )}
          </button>
          <input
            id="avatarInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
            aria-hidden="true"
          />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-8" noValidate>
          {/* Basic Info Section */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-100">
              Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                id="fullName"
                register={register}
                error={errors.fullName?.message}
              />
              <Input label="University ID" id="uniId" register={register} disabled />
              <Input label="Email" id="email" register={register} disabled type="email" />
              <Input
                label="Graduation Year"
                id="graduationYear"
                register={register}
                disabled
                type="number"
                error={errors.graduationYear?.message}
              />
              <Input
                label="Session"
                id="session"
                register={register}
                disabled
                error={errors.session?.message}
              />
              <Input
                label="Batch No"
                id="batchNo"
                register={register}
                disabled
                type="number"
                error={errors.batchNo?.message}
              />

              <Input
                label="Phone Number"
                id="phoneNo"
                register={register}
                error={errors.phoneNo?.message}
              />
            </div>
          </div>

          {/* Bio Section */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-100">
              About You
            </h2>
            <Textarea
              label="Bio"
              id="bio"
              register={register}
              rows={4}
              error={errors.bio?.message}
            />
          </div>

          {/* Experiences Section */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800">Work Experience</h2>
              <button
                type="button"
                onClick={() =>
                  appendExperience({
                    companyName: "",
                    designation: "",
                    startDate: "",
                    endDate: "",
                    description: "",
                    isCurrent: false,
                  })
                }
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-blue-600 hover:text-blue-700 
                  bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Add Experience
              </button>
            </div>

            {experienceFields.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-200 mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 mx-auto text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <p className="mt-2 text-gray-500">No experiences added yet</p>
              </div>
            )}

            <div className="space-y-4">
              {experienceFields.map((field, idx) => (
                <div
                  key={field.id}
                  className="p-5 bg-white rounded-lg border border-gray-200 hover:border-gray-300 shadow-xs relative transition-all duration-200"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <Input
                      label="Company Name"
                      id={`experiences.${idx}.companyName`}
                      register={register}
                      error={errors.experiences?.[idx]?.companyName?.message as string}
                    />
                    <Input
                      label="Designation"
                      id={`experiences.${idx}.designation`}
                      register={register}
                      error={errors.experiences?.[idx]?.designation?.message as string}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <Input
                      label="Start Date"
                      id={`experiences.${idx}.startDate`}
                      register={register}
                      type="date"
                      error={errors.experiences?.[idx]?.startDate?.message as string}
                    />
                    <Input
                      label="End Date"
                      id={`experiences.${idx}.endDate`}
                      register={register}
                      type="date"
                      error={errors.experiences?.[idx]?.endDate?.message as string}
                    />
                  </div>

                  <Textarea
                    label="Description"
                    id={`experiences.${idx}.description`}
                    register={register}
                    rows={3}
                    error={errors.experiences?.[idx]?.description?.message as string}
                  />

                  <div className="mt-3 flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 text-sm text-gray-600">
                      <input
                        type="checkbox"
                        {...register(`experiences.${idx}.isCurrent`)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                      />
                      Currently Working Here
                    </label>

                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      className="text-red-500 hover:text-red-600 text-sm font-medium flex items-center gap-1"
                      aria-label="Remove experience"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links Section */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-100">
              Social Links
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input
                label="LinkedIn URL"
                id="socialLinks.linkedin"
                register={register}
                error={errors.socialLinks?.linkedin?.message as string}
              />
              <Input
                label="GitHub URL"
                id="socialLinks.github"
                register={register}
                error={errors.socialLinks?.github?.message as string}
              />
              <Input
                label="Twitter URL"
                id="socialLinks.twitter"
                register={register}
                error={errors.socialLinks?.twitter?.message as string}
              />
              <Input
                label="Facebook URL"
                id="socialLinks.facebook"
                register={register}
                error={errors.socialLinks?.facebook?.message as string}
              />
              <Input
                label="WhatsApp"
                id="socialLinks.whatsapp"
                register={register}
                error={errors.socialLinks?.whatsapp?.message as string}
              />
              <Input
                label="Portfolio URL"
                id="socialLinks.portfolio"
                register={register}
                error={errors.socialLinks?.portfolio?.message as string}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || uploadingImage}
            className={`w-full py-3 rounded-lg text-white font-semibold transition-colors duration-200
              ${isSubmitting || uploadingImage ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {isSubmitting || uploadingImage ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Profile;
