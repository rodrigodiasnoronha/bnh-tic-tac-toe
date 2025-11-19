import { GoogleGenAI, Type } from "@google/genai";
import { BoardState, Player } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBestMove = async (board: BoardState): Promise<number> => {
  // Convert board to a readable string format for the AI
  const boardStr = JSON.stringify(board);
  
  const prompt = `
    You are playing Tic-Tac-Toe. You are the Villain ('O').
    The opponent is the Hero ('X').
    The board array is: ${boardStr}.
    'null' means empty.
    
    Analyze the board. 
    1. Check if you can win immediately.
    2. Check if you need to block the opponent from winning immediately.
    3. Otherwise, pick the strategic best spot (center, corners, etc.).
    
    Return ONLY the index (0-8) of your move.
    Do not pick an index that is already 'X' or 'O'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            move: {
              type: Type.INTEGER,
              description: "The index (0-8) of the best move.",
            }
          },
          required: ["move"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");
    
    const result = JSON.parse(jsonText);
    return result.move;
  } catch (error) {
    console.error("Error getting AI move:", error);
    // Fallback: Pick first empty random slot if AI fails
    const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null) as number[];
    return emptyIndices.length > 0 ? emptyIndices[Math.floor(Math.random() * emptyIndices.length)] : -1;
  }
};