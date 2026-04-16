import React, { useState } from "react";
import type { statusType } from "../Pills/Pills";

interface JobFormProps {
  handleCloseClick: () => void;
  statusType: statusType;
  handleJobFormSubmit: (statusType: statusType, formData: formData) => void;
}

interface formData {
  jobTitle: string;
  companyName: string;
}

const JobForm = ({
  handleCloseClick,
  statusType,
  handleJobFormSubmit,
}: JobFormProps) => {
  const [formData, setFormData] = useState<formData>({
    jobTitle: "",
    companyName: "",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = [];
    if (formData.jobTitle.trim() === "") {
      newErrors.push({ jobTitleErrors: "must not be empty" });
    } else if (formData.companyName.trim() === "") {
      newErrors.push({ companyNameErrors: "must not be empty" });
    }

    handleJobFormSubmit(statusType, formData);
    handleCloseClick();
  };
  return (
    <div className="absolute top-1/2 left-1/2 m-auto -translate-x-1/2 opacity-75 -translate-y-1/2 h-full flex items-center justify-center w-full bg-black">
      <div className="  bg-white shadow-md rounded-md px-6 py-3 max-w-150 w-full">
        <div className="flex justify-between items-center mb-6">
          <h4 className="font-bold text-xl">Add {statusType}</h4>
          <button className="font-bold" onClick={handleCloseClick}>
            X
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 mb-6">
            <label htmlFor="companyName">Company Name</label>
            <input
              onChange={handleFormChange}
              className="px-3 py-2 border-none focus:border focus:border-red-300 focus: outline-red-300"
              type="text"
              name="companyName"
              value={formData.companyName}
              id="companyName"
              placeholder="Enter Company Name "
            />
          </div>
          <div className="flex flex-col gap-2 mb-6">
            <label htmlFor="jobTitle">Job Title</label>
            <input
              onChange={handleFormChange}
              value={formData.jobTitle}
              className="px-3 py-2 border-none focus:border focus:border-red-300 focus: outline-red-300"
              type="text"
              name="jobTitle"
              id="jobTitle"
              placeholder="Enter Job Title"
            />
          </div>
          <button className="bg-primary px-3 py-2 rounded-md text-white text-center w-full">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default JobForm;
