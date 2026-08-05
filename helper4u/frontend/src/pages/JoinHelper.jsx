import React, { useState } from "react";
import axios from "axios";

const API_URL = "https://helper4u-v2sr.onrender.com";

export default function JoinHelper() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    category: "",
    experience: "",
  });

  const [aadhaarFront, setAadhaarFront] = useState(null);
  const [aadhaarBack, setAadhaarBack] = useState(null);
  const [selfie, setSelfie] = useState(null);
  const [experienceCertificate, setExperienceCertificate] = useState(null);
  const [policeVerification, setPoliceVerification] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("fullName", formData.fullName);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("address", formData.address);
    data.append("category", formData.category);
    data.append("experience", formData.experience);

    if (aadhaarFront)
      data.append("aadhaarFront", aadhaarFront);

    if (aadhaarBack)
      data.append("aadhaarBack", aadhaarBack);

    if (selfie)
      data.append("selfie", selfie);

    if (experienceCertificate)
      data.append(
        "experienceCertificate",
        experienceCertificate
      );

    if (policeVerification)
      data.append(
        "policeVerification",
        policeVerification
      );

    try {
      await axios.post(
        `${API_URL}/api/helpers/apply`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(
        "Application submitted successfully. Our team will verify your documents."
      );

      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Failed to submit application.");
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-2">
          Join as Helper
        </h1>

        <p className="text-gray-600 mb-8">
          Fill your details and upload verification
          documents.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            className="w-full border rounded-lg p-3"
            placeholder="Full Name"
            name="fullName"
            onChange={handleChange}
            required
          />

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Email"
            type="email"
            name="email"
            onChange={handleChange}
            required
          />

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Phone Number"
            name="phone"
            onChange={handleChange}
            required
          />

          <textarea
            className="w-full border rounded-lg p-3"
            placeholder="Address"
            name="address"
            onChange={handleChange}
            required
          />

          <select
            className="w-full border rounded-lg p-3"
            name="category"
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option>Electrician</option>
            <option>Plumber</option>
            <option>Carpenter</option>
            <option>Painter</option>
            <option>Driver</option>
            <option>Tutor</option>
            <option>Cook</option>
            <option>Cleaner</option>
          </select>

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Experience (Years)"
            name="experience"
            onChange={handleChange}
            required
          />

          <div>
            <label className="font-semibold">
              Aadhaar Front *
            </label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={(e) =>
                setAadhaarFront(e.target.files[0])
              }
              required
            />
          </div>

          <div>
            <label className="font-semibold">
              Aadhaar Back *
            </label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={(e) =>
                setAadhaarBack(e.target.files[0])
              }
              required
            />
          </div>

          <div>
            <label className="font-semibold">
              Selfie *
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setSelfie(e.target.files[0])
              }
              required
            />
          </div>

          <div>
            <label className="font-semibold">
              Experience Certificate
            </label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={(e) =>
                setExperienceCertificate(
                  e.target.files[0]
                )
              }
            />
          </div>

          <div>
            <label className="font-semibold">
              Police Verification
            </label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={(e) =>
                setPoliceVerification(
                  e.target.files[0]
                )
              }
            />
          </div>

          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full hover:bg-blue-700"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
