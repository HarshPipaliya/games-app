'use client';

import { Button } from '@/components/ui/button';
import React, { useEffect, useState, useRef } from 'react';

interface Question {
    rowIndex: number;
    colIndex: number;
    questionIndex: number;
    question: string;
    columns: number[];
    rows: number[];
}

const CreateCrosswordContainer = () => {
    const [rows, setRows] = useState<number>(0);
    const [cols, setCols] = useState<number>(0);
    const [crosswordGrid, setCrosswordGrid] = useState<string[][]>([]);
    const [acrossQ, setAcrossQ] = useState<Question[]>([]);
    const [downQ, setDownQ] = useState<Question[]>([]);
    const [selectedElement, setSelectedElement] = useState<[number, number]>([-1, -1])
    const [selectedRows, setSelectedRows] = useState<number[]>([]);
    const [selectedCols, setSelectedCols] = useState<number[]>([]);
    const [seletionAlignment, setSeletionAlignment] = useState<'across' | 'down'>('across');
    const [isGridCreated, setIsGridCreated] = useState(false);
    const cellRefs = useRef<(HTMLDivElement | null)[][]>([]); // Store refs for cells

    // Initialize grid
    const createGrid = () => {
        const grid: string[][] = Array.from({ length: rows }, () =>
            Array(cols).fill('')
        );
        setCrosswordGrid(grid);
        cellRefs.current = Array.from({ length: rows }, () => Array(cols).fill(null));
    };

    // Handle cell input
    const handleChangeCrossword = (
        e: React.SyntheticEvent<HTMLDivElement>,
        rowIndex: number,
        colIndex: number
    ) => {
        const div = e.currentTarget;
        const inputEvent = e.nativeEvent as InputEvent;
        let char = inputEvent.data?.slice(-1)?.toUpperCase() || ''; // Get latest typed character
        div.textContent = ''; // Clear content first
        div.textContent = char; // Set new character
        const newGrid = [...crosswordGrid];
        newGrid[rowIndex][colIndex] = char;
        setCrosswordGrid(newGrid);
    };

    // Handle keyboard navigation
    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLDivElement>,
        rowIndex: number,
        colIndex: number
    ) => {
        const isAcross = seletionAlignment === 'across';
        let nextRow = rowIndex;
        let nextCol = colIndex;

        if (e.key === 'ArrowRight' && isAcross) {
            nextCol = Math.min(colIndex + 1, cols - 1);
        } else if (e.key === 'ArrowLeft' && isAcross) {
            nextCol = Math.max(colIndex - 1, 0);
        } else if (e.key === 'ArrowDown' && !isAcross) {
            nextRow = Math.min(rowIndex + 1, rows - 1);
        } else if (e.key === 'ArrowUp' && !isAcross) {
            nextRow = Math.max(rowIndex - 1, 0);
        } else if (e.key === 'Backspace') {
            const newGrid = [...crosswordGrid];
            newGrid[rowIndex][colIndex] = '';
            setCrosswordGrid(newGrid);
            e.currentTarget.textContent = '';
            return;
        } else {
            return; // Ignore other keys
        }

        // Move focus to next cell if it’s editable
        if (
            crosswordGrid[nextRow]?.[nextCol] !== undefined &&
            (!isGridCreated || crosswordGrid[nextRow][nextCol] !== '')
        ) {
            cellRefs.current[nextRow][nextCol]?.focus();
            handleCellClick(nextRow, nextCol);
        }
        e.preventDefault();
    };

    const handleSubmit = () => {
        let questionIndex = 1;
        const _acrossQ: Question[] = [];
        const _downQ: Question[] = [];

        crosswordGrid.forEach((row, rowIndex) => {
            row.forEach((cell, colIndex) => {
                const leftElem = row[colIndex - 1];
                const rightElem = row[colIndex + 1];
                let isAcross = false;
                let isDown = false;

                if ((!leftElem && rightElem) && cell) {
                    const cols = [];
                    for (let index = colIndex; index < row.length; index++) {
                        if (!row[index]) break;
                        cols.push(index);
                    }
                    _acrossQ.push({
                        rowIndex,
                        colIndex,
                        questionIndex,
                        question: '',
                        columns: cols,
                        rows: [rowIndex],
                    });
                    isAcross = true;
                }

                const upElem = crosswordGrid[rowIndex - 1]?.[colIndex];
                const downElem = crosswordGrid[rowIndex + 1]?.[colIndex];
                if ((!upElem && downElem) && cell) {
                    const rows = [];
                    for (let index = rowIndex; index < crosswordGrid.length; index++) {
                        if (!crosswordGrid[index][colIndex]) break;
                        rows.push(index);
                    }
                    _downQ.push({
                        rowIndex,
                        colIndex,
                        questionIndex,
                        question: '',
                        rows,
                        columns: [colIndex],
                    });
                    isDown = true;
                }

                if (isAcross || isDown) questionIndex += 1;
            });
        });

        setAcrossQ(_acrossQ);
        setDownQ(_downQ);
        setIsGridCreated(true);
    };

    const handleQClick = (question: Question, alignment: 'across' | 'down') => {
        setSelectedRows(question.rows);
        setSelectedCols(question.columns);
        setSeletionAlignment(alignment);
        // Focus first cell of selected clue
        cellRefs.current[question.rowIndex][question.columns[0]]?.focus();
        setSelectedElement([question.rowIndex, question.colIndex]);
    };

    const handleCellClick = (rowIndex: number, colIndex: number) => {
        let alignment = seletionAlignment;
        if (selectedRows.includes(rowIndex) && selectedCols.includes(colIndex)) {
            alignment = alignment === 'across' ? 'down' : 'across';
        }
        if (alignment === 'across') {
            const elem = acrossQ.find(
                (q) => q.rows.includes(rowIndex) && q.columns.includes(colIndex)
            );
            if (elem) {
                setSelectedRows(elem.rows);
                setSelectedCols(elem.columns);
            }
        } else {
            const elem = downQ.find(
                (q) => q.rows.includes(rowIndex) && q.columns.includes(colIndex)
            );
            if (elem) {
                setSelectedRows(elem.rows);
                setSelectedCols(elem.columns);
            }
        }
        setSeletionAlignment(alignment);
        setSelectedElement([rowIndex, colIndex]);
    };

    useEffect(() => {
        console.log({ selectedRows, selectedCols, seletionAlignment });
    }, [selectedRows, selectedCols, seletionAlignment]);

    return (
        <div className="p-4">
            <div className="mb-4 flex gap-2">
                <input
                    className="border p-1"
                    placeholder="Rows"
                    type="number"
                    value={rows}
                    onChange={(e) => setRows(Number(e.target.value))}
                />
                <input
                    className="border p-1"
                    placeholder="Cols"
                    type="number"
                    value={cols}
                    onChange={(e) => setCols(Number(e.target.value))}
                />
                <Button onClick={createGrid}>Create</Button>
            </div>

            <div className="flex flex-col">
                {crosswordGrid.map((row, rowIndex) => (
                    <div key={`row-${rowIndex}`} className="flex">
                        {row.map((value, colIndex) => {
                            const isBlack = isGridCreated && !value;
                            const isSelected =
                                selectedRows.includes(rowIndex) && selectedCols.includes(colIndex);
                            const isElementSelected = selectedElement[0] === rowIndex && selectedElement[1] === colIndex
                            return (
                                <div
                                    key={`cell-${rowIndex}-${colIndex}`}
                                    className="relative w-12 h-12 cursor-pointer"
                                >
                                    <div
                                        ref={(el) => {
                                            cellRefs.current[rowIndex][colIndex] = el; // No return
                                        }}
                                        contentEditable={!isBlack}
                                        suppressContentEditableWarning
                                        onInput={(e) => handleChangeCrossword(e, rowIndex, colIndex)}
                                        // onKeyDown={(e) => handleKeyDown(e, rowIndex, colIndex)}
                                        onClick={() => handleCellClick(rowIndex, colIndex)}
                                        className={`w-full h-full border flex items-center justify-center text-2xl font-bold uppercase  cursor-pointer caret-transparent selection:bg-transparent
                      ${isBlack ? 'bg-black border-white' : 'bg-white'}
                      ${isSelected ? '!bg-blue-200' : ''}
                      ${isElementSelected ? '!bg-blue-400' : ''}
                      outline-none select-none`}
                                    >
                                        {value}
                                    </div>
                                    <span className="absolute top-0 left-1 text-xs text-gray-500">
                                        {acrossQ.find(
                                            (q) => q.rowIndex === rowIndex && q.colIndex === colIndex
                                        )?.questionIndex ||
                                            downQ.find(
                                                (q) => q.rowIndex === rowIndex && q.colIndex === colIndex
                                            )?.questionIndex}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>

            <Button onClick={handleSubmit} className="mt-4">
                Submit
            </Button>

            <div className="mt-4 flex gap-4">
                <div>
                    <h2 className="font-bold">ACROSS</h2>
                    <ul>
                        {acrossQ.map((q) => (
                            <li
                                key={`across-${q.questionIndex}`}
                                onClick={() => handleQClick(q, 'across')}
                                className="cursor-pointer hover:underline"
                            >
                                {q.questionIndex}. Enter question here
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="font-bold">DOWN</h2>
                    <ul>
                        {downQ.map((q) => (
                            <li
                                key={`down-${q.questionIndex}`}
                                onClick={() => handleQClick(q, 'down')}
                                className="cursor-pointer hover:underline"
                            >
                                {q.questionIndex}. Enter question here
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CreateCrosswordContainer;