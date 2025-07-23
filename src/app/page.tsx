import React from 'react'
import { Calculator, Target, Trophy, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const gameCategories = [
    {
        id: "math",
        title: "Math Games",
        description: "Challenge your mathematical skills with fun and engaging games",
        icon: Calculator,
        gamesCount: 4,
        color: "bg-blue-500"
    }
];

const features = [
    {
        icon: Zap,
        title: "Fast-Paced",
        description: "60-second challenges to test your speed"
    },
    {
        icon: Target,
        title: "Accuracy Focused",
        description: "Track your correct and wrong answers"
    },
    {
        icon: Trophy,
        title: "Detailed Results",
        description: "See your performance breakdown"
    }
];

const Home = () => {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10">
                <div className="max-w-6xl mx-auto px-6 py-16">
                    <div className="text-center mb-16">
                        <h1 className="text-5xl font-bold mb-6">
                            Brain Training Games
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Sharpen your mind with our collection of fun and challenging games.
                            Perfect for students, professionals, and anyone who loves a good mental workout!
                        </p>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        {features.map((feature, index) => {
                            const IconComponent = feature.icon;
                            return (
                                <div key={index} className="text-center">
                                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <IconComponent className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Game Categories */}
            <div className="max-w-6xl mx-auto px-6 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">Choose Your Challenge</h2>
                    <p className="text-muted-foreground text-lg">
                        Select a category and start training your brain
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {gameCategories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                            <Card key={category.id} className="hover:shadow-xl transition-all duration-300 hover:scale-105">
                                <CardHeader className="text-center">
                                    <div className={`w-16 h-16 rounded-2xl ${category.color} flex items-center justify-center mx-auto mb-4`}>
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                                    <CardDescription className="text-base">
                                        {category.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="text-center">
                                    <div className="mb-4">
                                        <span className="text-2xl font-bold text-primary">{category.gamesCount}</span>
                                        <span className="text-muted-foreground ml-2">games available</span>
                                    </div>
                                    <Link href={`/category/${category.id}`}>
                                        <Button size="lg" className="w-full">
                                            Start Playing
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>

            {/* Call to Action */}
            <div className="bg-muted/50 py-16">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <h2 className="text-3xl font-bold mb-4">Ready to Challenge Yourself?</h2>
                    <p className="text-muted-foreground text-lg mb-8">
                        Join thousands of players improving their skills every day
                    </p>
                    <Link href="/category/math">
                        <Button size="lg" className="gap-2">
                            <Calculator className="w-5 h-5" />
                            Start with Math Games
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home;