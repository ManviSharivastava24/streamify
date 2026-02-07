import { useState } from "react";
import useAuthUser from "../hooks/useAuthUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "../lib/api";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    profilePic: authUser.profilePic || "",
    nativeLanguage: authUser.nativeLanguage || "",
    learningLanguage: authUser.learningLanguage || "",
    location: authUser.location || "",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries(["authUser"]);
      toast.success("Profile updated successfully");
    },
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(formData);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Edit Profile</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Avatar */}
        <div>
          <label className="label">Avatar URL</label>
          <input
            type="text"
            name="profilePic"
            value={formData.profilePic}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        {/* Country */}
        <div>
          <label className="label">Country</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        {/* Native Language */}
        <div>
          <label className="label">Native Language</label>
          <input
            type="text"
            name="nativeLanguage"
            value={formData.nativeLanguage}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        {/* Learning Language */}
        <div>
          <label className="label">Learning Language</label>
          <input
            type="text"
            name="learningLanguage"
            value={formData.learningLanguage}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        <button
          className="btn btn-primary w-full"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
