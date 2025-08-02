'use client';

import { SelectedDirection } from '@/types/crossword';
import React, { useState } from 'react';

const crossword = [
    ["A", "B", "C", "D"],
    ["E", "F", "G", "H"],
    ["I", "J", "K", "P"],
    ["P", "F", "L", "O"],
    ["Q", "F", "M", "N"],
]

const CrosswordContainer = () => {
    const [direction, setDirection] = useState<SelectedDirection>(SelectedDirection.ACROSS);
    return (
        <div>
            <div className='flex flex-col'>
                {crossword.map((element) => {
                    return (
                        <div className='flex'>
                            {element.map((e) => {
                                return (
                                    <input className='w-[80px] h-[80px] flex items-center justify-center border cursor-pointer text-5xl text-center' value={e} />
                                )
                            })}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default CrosswordContainer