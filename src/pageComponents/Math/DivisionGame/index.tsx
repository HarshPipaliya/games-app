'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Play, RotateCcw } from 'lucide-react';
import ArithmeticGamePlayground from '@/components/ArithmeticGamePlayground';

const SubtractionGame = () => {
    const router = useRouter()

    const [showGuidance, setShowGuidance] = useState(true)
    const [_, setGameStarted] = useState(false)

    const game = {
        title: "Division Game",
        description: "Solve division problems as fast as you can!",
        operation: "÷",
        guidance: [
            "You will have 60 seconds to solve as many division problems as possible",
            "Each problem will show two numbers that you need to divide",
            "Type your answer in the input box and press Enter or click Submit",
            "Only whole number answers are required (no decimals)",
            "Try to be both fast and accurate for the best score!"
        ]
    }

    const handleStartGame = () => {
        setShowGuidance(false)
        setGameStarted(true)
    }

    const handleBackToGuidance = () => {
        setShowGuidance(true)
        setGameStarted(false)
    }

    if (showGuidance) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="max-w-4xl mx-auto">
                    <button
                        onClick={() => router.push('/games/math')}
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Math Games
                    </button>

                    <div className="max-w-2xl mx-auto">
                        <Card>
                            <CardHeader className="text-center">
                                <CardTitle className="text-3xl">{game.title}</CardTitle>
                                <CardDescription className="text-lg">{game.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold mb-3">How to Play:</h3>
                                    <ul className="space-y-2">
                                        {game.guidance.map((instruction, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mt-0.5">
                                                    {index + 1}
                                                </span>
                                                <span className="text-muted-foreground">{instruction}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="text-center pt-4">
                                    <Button onClick={handleStartGame} size="lg" className="gap-2">
                                        <Play className="w-5 h-5" />
                                        Start Game
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <div className="max-w-4xl mx-auto p-6">
                <div className="flex items-center justify-between mb-6">
                    <Button variant="outline" onClick={handleBackToGuidance} className="gap-2">
                        <RotateCcw className="w-4 h-4" />
                        Back to Instructions
                    </Button>
                    <h1 className="text-2xl font-bold">{game.title}</h1>
                    <div className="w-32" />
                </div>

                <ArithmeticGamePlayground gameType="division" operation={game.operation} />
            </div>
        </div>
    )
}

export default SubtractionGame
