import { useState } from "react";
import "./App.css";
import KanbanCards from "./components/KanbanCards/KanbanCards";
import KanbanColumn from "./components/KanbanColumn/KanbanColumn";
import type { statusType } from "./components/Pills/Pills";
import StatusBar from "./components/StatusBar/StatusBar";
import JobForm from "./components/JobForm/JobForm";

interface jobData {
  id?: string;
  companyName: string;
  jobTitle: string;
}

interface storyType {
  status: statusType;
  items: jobData[];
}

function App() {
  const statuses: statusType[] = ["progress", "review", "completed"];
  const [selectedStatus, setSelectedStatus] = useState<statusType>("progress");
  const [jobFormOpen, setJobFormOpen] = useState(false);
  const [openEditCardDetails, setOpenEditCardDetails] = useState<{
    statusType: statusType;
    index: number | null;
  }>({
    statusType: "progress",
    index: null,
  });

  const story: storyType[] = [
    {
      status: statuses[0],
      items: [
        {
          id: crypto.randomUUID(),
          companyName: "Amazon",
          jobTitle: "Frontend Developer",
        },
        {
          id: crypto.randomUUID(),
          companyName: "Careem",
          jobTitle: "React Engineer",
        },
        {
          id: crypto.randomUUID(),
          companyName: "Noon",
          jobTitle: "UI Developer",
        },
      ],
    },
    {
      status: statuses[1],
      items: [
        {
          id: crypto.randomUUID(),
          companyName: "Microsoft",
          jobTitle: "Software Engineer",
        },
        {
          id: crypto.randomUUID(),
          companyName: "Talabat",
          jobTitle: "Frontend Engineer",
        },
      ],
    },
    {
      status: statuses[2],
      items: [
        {
          id: crypto.randomUUID(),
          companyName: "Google",
          jobTitle: "Frontend Developer",
        },
        {
          id: crypto.randomUUID(),
          companyName: "Meta",
          jobTitle: "UI Engineer",
        },
        {
          id: crypto.randomUUID(),
          companyName: "LinkedIn",
          jobTitle: "React Developer",
        },
        {
          id: crypto.randomUUID(),
          companyName: "Spotify",
          jobTitle: "Frontend Engineer",
        },
      ],
    },
  ];
  const [stories, setStories] = useState(story);

  const selectedStory = stories.find(
    (story) => story.status === openEditCardDetails.statusType,
  );

  const selectedCard =
    selectedStory && openEditCardDetails.index !== null
      ? selectedStory.items[openEditCardDetails.index]
      : null;

  console.log(selectedCard, "selectedCard is");

  const handleStatusClick = (type: statusType) => {
    console.log(type);
    setSelectedStatus(type);
    setJobFormOpen(true);
  };
  const handleFormData = (statusType: statusType, data: jobData) => {
    setStories((prev: storyType[]) => {
      return prev.map((item: storyType) => {
        if (item.status === statusType) {
          return { ...item, items: [...item.items, data] };
        }
        return item;
      });
    });
  };

  console.log(selectedStory);

  const moveJob = (job: jobData, from: statusType, to: statusType) => {
    setStories((prev) => {
      const updated = [...prev];

      const fromColumn = updated.find((col) => col.status === from);

      const toColumn = updated.find((col) => col.status === to);

      if (!fromColumn || !toColumn) return prev;

      const jobIndex = fromColumn.items.findIndex((item) => item.id === job.id);

      if (jobIndex === -1) return prev;

      const [movedJob] = fromColumn.items.splice(jobIndex, 1);

      toColumn.items.push(movedJob);

      return updated;
    });
  };
  return (
    <>
      <div className="h-screen px-2 relative">
        <div className="flex gap-2">
          {stories.map((item: storyType, index: number) => {
            return (
              <div key={index} className="w-full">
                <KanbanColumn>
                  <StatusBar
                    pillText={item.items.length}
                    type={item.status as statusType}
                    handleClick={handleStatusClick}
                  />
                  {item.items.map((it, index) => (
                    <div
                      key={it.id}
                      onClick={() =>
                        setOpenEditCardDetails({
                          statusType: item.status,
                          index: index,
                        })
                      }
                    >
                      <KanbanCards
                        title={it.companyName}
                        company={it.jobTitle}
                      />
                    </div>
                  ))}
                </KanbanColumn>
              </div>
            );
          })}
        </div>
        {jobFormOpen ? (
          <JobForm
            handleJobFormSubmit={handleFormData}
            statusType={selectedStatus}
            handleCloseClick={() => setJobFormOpen(!jobFormOpen)}
          />
        ) : null}
        {selectedCard && (
          <div className="absolute top-1/2 left-1/2 m-auto -translate-x-1/2 opacity-75 -translate-y-1/2 h-full flex items-center justify-center w-full bg-black">
            <div className="  bg-white shadow-md rounded-md px-6 py-3 max-w-150 w-full">
              <button
                onClick={() =>
                  setOpenEditCardDetails({
                    statusType: "progress",
                    index: null,
                  })
                }
                className="absolute top-3 right-3 text-black bg-gray-200 hover:bg-gray-300 rounded-full w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>
              <div className="flex flex-col gap-2 mb-6">
                <label htmlFor="companyName">Company Name</label>
                <input
                  className="px-3 py-2 border-none focus:border focus:border-red-300 focus: outline-red-300"
                  type="text"
                  name="companyName"
                  defaultValue={selectedCard?.companyName}
                  id="companyName"
                  placeholder="Enter Company Name "
                />
              </div>
              <div className="flex flex-col gap-2 mb-6">
                <label htmlFor="jobTitle">Job Title</label>
                <input
                  defaultValue={selectedCard?.jobTitle}
                  className="px-3 py-2 border-none focus:border focus:border-red-300 focus: outline-red-300"
                  type="text"
                  name="jobTitle"
                  id="jobTitle"
                  placeholder="Enter Job Title"
                />
              </div>
              <div className="flex gap-3 mt-4">
                {selectedStory?.status !== "progress" && (
                  <button
                    onClick={() => {
                      moveJob(selectedCard, selectedStory!.status, "progress");
                      setOpenEditCardDetails({
                        statusType: "progress",
                        index: null,
                      });
                    }}
                    className="px-3 py-2 bg-gray-500 text-white rounded"
                  >
                    Move to Progress
                  </button>
                )}

                {selectedStory?.status !== "review" && (
                  <button
                    onClick={() => {
                      moveJob(selectedCard, selectedStory!.status, "review");
                      setOpenEditCardDetails({
                        statusType: "review",
                        index: null,
                      });
                    }}
                    className="px-3 py-2 bg-yellow-500 text-white rounded"
                  >
                    Move to Review
                  </button>
                )}

                {selectedStory?.status !== "completed" && (
                  <button
                    onClick={() => {
                      moveJob(selectedCard, selectedStory!.status, "completed");
                      setOpenEditCardDetails({
                        statusType: "completed",
                        index: null,
                      });
                    }}
                    className="px-3 py-2 bg-green-600 text-white rounded"
                  >
                    Move to Completed
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
