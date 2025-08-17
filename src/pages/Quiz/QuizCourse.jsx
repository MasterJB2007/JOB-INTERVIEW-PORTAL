import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";

const QuizCourse = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const topic = queryParams.get("topic");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  // Fetch quiz questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `http://localhost:4000/api/quiz/questions/${topic}`
        );
        const data = await res.json();

        // Expecting { questions: [ { question, options, answer } ] }
        setQuestions(data.questions || []);
      } catch (err) {
        console.error("Failed to load quiz:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [topic]);

  const handleNext = () => {
    const correctAnswer = questions[currentIndex].answer;

    // ✅ Check answer by index (better than by text)
    if (selectedAnswer === correctAnswer) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      handleSubmitResult();
    }
  };

  const handleSubmitResult = async () => {
    try {
      const finalScore =
        score + (selectedAnswer === questions[currentIndex].answer ? 1 : 0);

      // Save attempt in backend
      await fetch("http://localhost:4000/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          topic,
          score: finalScore,
          total: questions.length,
        }),
      });

      // Redirect to QuizResult page
      navigate(`/quiz/result?score=${finalScore}&total=${questions.length}`);
    } catch (err) {
      console.error("Failed to submit quiz:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        Loading Quiz...
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white px-6 py-12">
      <Card className="w-full max-w-2xl bg-gray-800 border border-gray-700 shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {topic.toUpperCase()} Quiz
          </CardTitle>
        </CardHeader>
        <CardContent>
          <h2 className="text-xl font-semibold mb-6">
            Q{currentIndex + 1}. {currentQuestion?.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion?.options.map((option, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedAnswer(idx)} // ✅ save index
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedAnswer === idx
                    ? "bg-cyan-600 border-cyan-400"
                    : "bg-gray-700 border-gray-600 hover:bg-gray-600"
                }`}
              >
                {option}
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button
            disabled={selectedAnswer === null}
            onClick={handleNext}
            className="bg-cyan-500 hover:bg-cyan-600 text-white"
          >
            {currentIndex + 1 === questions.length ? "Finish" : "Next"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default QuizCourse;
