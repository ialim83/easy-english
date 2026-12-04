import { Worker, Viewer } from "@react-pdf-viewer/core";
import "pdfjs-dist/build/pdf.worker.entry";


function SecondPaperQuestion() {
  return (
      <div className="h-full w-full lg:w-[85%] mx-auto">
        <div className="py-20">
          <h2 className="text-center">SSC Board Question</h2>
        </div>
  
        <div className="py-5">
          <div>
            <Worker
              workerUrl={`https://unpkg.com/pdfjs-dist@2.9.359/build/pdf.worker.min.js`}
            >
              <Viewer fileUrl="/25SSCEnglishBoardQuestions-2nd-Papers.pdf" />
            </Worker>
          </div>
          <div className="text-center py-4">
            <a
              href="/25SSCEnglishBoardQuestions-2nd-Papers.pdf"
              download
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    );
}

export default SecondPaperQuestion;
