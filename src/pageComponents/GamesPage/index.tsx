'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus, Minus, X, Divide } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

const GamesPage = () => {

    const { categoryId } = useParams();

    const categories = {
        math: {
            title: "Math Games",
            description: "Improve your mathematical skills with these fun games",
            games: [
                {
                    id: "addition",
                    title: "Addition Game",
                    description: "Practice addition with random numbers",
                    icon: Plus,
                    color: "bg-green-500"
                },
                {
                    id: "subtraction",
                    title: "Subtraction Game",
                    description: "Practice subtraction with random numbers",
                    icon: Minus,
                    color: "bg-red-500"
                },
                {
                    id: "multiplication",
                    title: "Multiplication Game",
                    description: "Practice multiplication with random numbers",
                    icon: X,
                    color: "bg-blue-500"
                },
                {
                    id: "division",
                    title: "Division Game",
                    description: "Practice division with random numbers",
                    icon: Divide,
                    color: "bg-purple-500"
                }
            ]
        }
    };

    const category = categories[categoryId as keyof typeof categories];

    if (!category) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <div className="text-center">
                        <h1 className="text-2xl font-bold">Category not found</h1>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-4xl mx-auto">
                <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </Link>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">{category.title}</h1>
                    <p className="text-muted-foreground text-lg">{category.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.games.map((game) => {
                        const IconComponent = game.icon;
                        return (
                            <Card key={game.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className={`w-12 h-12 rounded-lg ${game.color} flex items-center justify-center mb-2`}>
                                        <IconComponent className="w-6 h-6 text-white" />
                                    </div>
                                    <CardTitle>{game.title}</CardTitle>
                                    <CardDescription>{game.description}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Link href={`/playground/math/${game.id}`}>
                                        <Button className="w-full">
                                            Start Game
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default GamesPage;