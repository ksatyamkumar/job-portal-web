import { Job } from "../models/job.model.js";

// Admin will post the job
export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experience,
      position,
      companyId,
    } = req.body;
    const userId = req.id;
    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !experience ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      jobType,
      // experienceLevel: experience,
      // position,
       experienceLevel: Number(experience),
      position: Number(position),
      company: companyId,
      created_by: userId,
    });

    return res.status(200).json({
      message: "new job created successfully",
      job,
      success: true,
    });
  // } catch (error) {
  //   console.log(error);
  // }
  } catch (error) {
    console.log(error);

    return res.status(500).json({
        message: "Internal server error",
        success: false
    });
}
};

// for student
export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || ""; //http://localhost:8000/api/v1/job?keyword=frontend
    // MongoDB search query (for searching keyword in title or description)
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } }, // $regex ka matlab search pattern. (if keywor is frontend then it also search and include frontedn dev and senior frontend dev not only frontend)
        { description: { $regex: keyword, $options: "i" } }, //i ka matlab case insensitive search
      ],
    };

    /* 
    2️⃣ .populate()
.populate({
  path: "company"
})

Ye MongoDB reference data ko fetch karta hai.

Usually Job schema me company aise store hoti hai:

company: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Company"
}

Database me job document:

{
 "title": "Frontend Developer",
 "company": "66f2a3b7e91b3f6a2c2f12a1"
}

Yaha company sirf ID hai.

Agar populate nahi use karo to result aisa aayega:

{
 "title": "Frontend Developer",
 "company": "66f2a3b7e91b3f6a2c2f12a1"
}
Populate use karne ke baad
.populate("company")

Result:

{
 "title": "Frontend Developer",
 "company": {
    "_id": "66f2a3b7e91b3f6a2c2f12a1",
    "name": "Google",
    "location": "USA"
 }
}

Matlab:

👉 Company ki full details bhi aa jaati hain

Yeh SQL JOIN jaisa behaviour hai.

3️⃣ .sort()
.sort({ createdAt: -1 })

Yeh data ko order me arrange karta hai.

Value	Meaning
1	Ascending (old → new)
-1	Descending (new → old)
    */
    const jobs = await Job.find(query)
      .populate({
        path: "company",
      })
      .sort({ createdAt: -1 });
    if (!jobs) {
      return res.status(400).json({
        message: "Jobs not found.",
        success: false,
      });
    }

    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// for student
export const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate({
      path: "applications"
    })
    if (!job) {
      return res.status(400).json({
        message: "Job not exist with this id.",
        success: false,
      });
    }

    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

// How much job is created by admin
export const getAdminJobs = async (req, res) => {
  try {
    // const adminId = req.id;
    // const jobs = await Job.find({ created_by: adminId });
     const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path:'company',
            createdAt:-1
        });
    if (!jobs) {
      return res.status(400).json({
        message: "Jobs not found.",
        success: false,
      });
    }

    return res.status(200).json({
      message: "All jobs fetched successfully.",
      jobs,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};




export const updateJob = async (req, res) => {
  try {
    const updatedData = req.body;

    if (updatedData.requirements) {
      updatedData.requirements =
        updatedData.requirements.split(",");
    }

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Job updated successfully",
      success: true,
      job,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
