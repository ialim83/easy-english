
import FirstPaperQuestion from "../../../src/components/ssc/FirstPaperQuestion";
import SecondPaperQuestion from "../../../src/components/ssc/SecondPaperQuestion";
import { useState } from "react";


const SscQuestion = () => {
  const [activeTab, setActiveTab] = useState<
      "FirstPaper" | "SecondPaper"
    >("FirstPaper");
  return (
    <div className="min-h-screen lg:w-10/12 mx-auto">
      <div className="py-20 text-center">
        <h1 className="text-green-500">Questions</h1>
      </div>
      {/* Tabs */}
      <div className="flex justify-center space-x-4 mb-6 border-b border-gray-300">
        <button
          onClick={() => setActiveTab("FirstPaper")}
          className={`py-2 px-2 font-semibold ${
            activeTab === "FirstPaper"
              ? "border-b-2 border-blue-500 text-blue-500"
              : "text-gray-500"
          }`}
        >
          First Paper
        </button>
        <button
          onClick={() => setActiveTab("SecondPaper")}
          className={`py-2 px-2 font-semibold ${
            activeTab === "SecondPaper"
              ? "border-b-2 border-blue-500 text-blue-500"
              : "text-gray-500"
          }`}
        >
          Second Paper
        </button>
        
      </div>

      {/* Tab Content */}
      <div className=" py-3 overflow-x-auto text-base">
        {activeTab === "FirstPaper" && <FirstPaperQuestion />}
        {activeTab === "SecondPaper" && <SecondPaperQuestion />}
      
      </div>
    </div>
  );
};

export default SscQuestion;
