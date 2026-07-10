import Layout from "../components/Layout";
import RichTextEditor from "../components/RichTextEditor";

function QuestionDetails() {
  return (
    <Layout>

      <div className="bg-white rounded-xl shadow-lg p-8">

        <p className="text-gray-500 mb-6">
          Questions &gt; SQL &gt; Join Columns
        </p>

        <h1 className="text-3xl font-bold">
          How to join two columns in SQL?
        </h1>

        <div className="flex gap-8 mt-8">

          <div className="text-center">

            <button>▲</button>

            <h2 className="text-2xl font-bold">15</h2>

            <button>▼</button>

          </div>

          <div>

            <p>
              Full question description appears here...
            </p>

          </div>

        </div>

        <hr className="my-10" />

        <h2 className="text-2xl font-semibold mb-6">
          Answers
        </h2>

        <div className="space-y-6">

          <div className="border rounded-lg p-5">
            Answer 1
          </div>

          <div className="border rounded-lg p-5">
            Answer 2
          </div>

        </div>

        <div className="mt-12">

          <h2 className="text-2xl font-semibold mb-4">
            Submit Your Answer
          </h2>

          <RichTextEditor />

          <button className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
            Submit Answer
          </button>

        </div>

      </div>

    </Layout>
  );
}

export default QuestionDetails;