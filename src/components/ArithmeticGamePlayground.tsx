import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Timer, Trophy, RotateCcw } from "lucide-react";

interface GameResult {
  expression: string;
  userAnswer: string;
  correctAnswer: number;
  isCorrect: boolean;
}

interface GamePlaygroundProps {
  gameType: string;
  operation: string;
}

const ArithmeticGamePlayground = ({ gameType }: GamePlaygroundProps) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentExpression, setCurrentExpression] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [gameActive, setGameActive] = useState(true);
  const [results, setResults] = useState<GameResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const generateExpression = () => {
    let num1, num2, answer;

    switch (gameType) {
      case "addition":
        num1 = Math.floor(Math.random() * 99) + 1;
        num2 = Math.floor(Math.random() * 99) + 1;
        answer = num1 + num2;
        return { expression: `${num1} + ${num2}`, answer };

      case "subtraction":
        num1 = Math.floor(Math.random() * 99) + 1;
        num2 = Math.floor(Math.random() * num1) + 1; // Ensure positive result
        answer = num1 - num2;
        return { expression: `${num1} - ${num2}`, answer };

      case "multiplication":
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        answer = num1 * num2;
        return { expression: `${num1} × ${num2}`, answer };

      case "division":
        num2 = Math.floor(Math.random() * 12) + 1;
        answer = Math.floor(Math.random() * 12) + 1;
        num1 = num2 * answer; // Ensure whole number result
        return { expression: `${num1} ÷ ${num2}`, answer };

      default:
        return { expression: "1 + 1", answer: 2 };
    }
  };

  const startNewExpression = () => {
    const { expression, answer } = generateExpression();
    setCurrentExpression(expression);
    setCorrectAnswer(answer);
    setUserAnswer("");
  };

  const handleSubmit = () => {
    if (!userAnswer.trim() || !gameActive) return;

    const isCorrect = parseInt(userAnswer) === correctAnswer;
    const result: GameResult = {
      expression: currentExpression,
      userAnswer: userAnswer,
      correctAnswer: correctAnswer,
      isCorrect: isCorrect
    };

    setResults(prev => [...prev, result]);
    startNewExpression();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const resetGame = () => {
    setTimeLeft(60);
    setGameActive(true);
    setResults([]);
    setShowResults(false);
    startNewExpression();
    inputRef.current?.focus();
  };

  useEffect(() => {
    startNewExpression();
  }, [gameType]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [currentExpression]);

  useEffect(() => {
    if (!gameActive) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameActive(false);
          setShowResults(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive]);

  const correctCount = results.filter(r => r.isCorrect).length;
  const wrongCount = results.length - correctCount;

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl flex items-center justify-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-500" />
              Game Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-muted rounded-lg p-4">
                <div className="text-2xl font-bold">{results.length}</div>
                <div className="text-muted-foreground">Total Attempted</div>
              </div>
              <div className="bg-green-100 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">{correctCount}</div>
                <div className="text-muted-foreground">Correct</div>
              </div>
              <div className="bg-red-100 dark:bg-red-900/20 rounded-lg p-4">
                <div className="text-2xl font-bold text-red-600">{wrongCount}</div>
                <div className="text-muted-foreground">Wrong</div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-lg font-semibold mb-2">
                Accuracy: {results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0}%
              </div>
              <Button onClick={resetGame} className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Play Again
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Detailed Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {results.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    {result.isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                    <span className="font-mono text-lg">{result.expression} = </span>
                    <span className={`font-bold ${result.isCorrect ? "text-green-600" : "text-red-600"}`}>
                      {result.userAnswer}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {!result.isCorrect && (
                      <span className="text-sm text-muted-foreground">
                        Correct: {result.correctAnswer}
                      </span>
                    )}
                    <Badge variant={result.isCorrect ? "default" : "destructive"}>
                      {result.isCorrect ? "Correct" : "Wrong"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className={`flex items-center gap-2 text-lg font-semibold ${timeLeft <= 10 ? "text-red-500" : ""}`}>
              <Timer className="w-5 h-5" />
              {timeLeft}s
            </div>
            <div className="text-muted-foreground">
              Solved: {results.length}
            </div>
          </div>
          <CardTitle className="text-4xl font-mono">
            {currentExpression} = ?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-3">
            <Input
              ref={inputRef}
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Your answer..."
              className="text-xl text-center font-mono"
              disabled={!gameActive}
            />
            <Button
              onClick={handleSubmit}
              disabled={!userAnswer.trim() || !gameActive}
              className="px-8"
            >
              Submit
            </Button>
          </div>

          {results.length > 0 && (
            <div className="text-center text-sm text-muted-foreground">
              Last answer: {results[results.length - 1].isCorrect ? (
                <span className="text-green-600 font-medium">Correct!</span>
              ) : (
                <span className="text-red-600 font-medium">
                  Wrong (Answer: {results[results.length - 1].correctAnswer})
                </span>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ArithmeticGamePlayground;