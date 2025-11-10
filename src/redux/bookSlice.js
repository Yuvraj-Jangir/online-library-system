import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    books: [
        { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", description: "Classic novel about wealth and society.", rating: 5 },
        { id: 2, title: "Dune", author: "Frank Herbert", category: "Sci-Fi", description: "Epic science fiction story on desert planet.", rating: 4 },
        { id: 3, title: "Sapiens", author: "Yuval Noah Harari", category: "Non-Fiction", description: "Brief history of humankind.", rating: 5 },
        { id: 4, title: "1984", author: "George Orwell", category: "Fiction", description: "Dystopian novel about totalitarian regime.", rating: 5 },
        { id: 5, title: "Foundation", author: "Isaac Asimov", category: "Sci-Fi", description: "Epic saga of a galactic empire.", rating: 4 },
        { id: 6, title: "Educated", author: "Tara Westover", category: "Non-Fiction", description: "Memoir about growing up in a strict family and seeking education.", rating: 5 },
        { id: 7, title: "Brave New World", author: "Aldous Huxley", category: "Fiction", description: "A futuristic world controlled by technology and conditioning.", rating: 4 },
        { id: 8, title: "The Martian", author: "Andy Weir", category: "Sci-Fi", description: "Story of an astronaut stranded on Mars.", rating: 5 }
    ]
};

const bookSlice = createSlice({
    name: "books",
    initialState,
    reducers: {
        addBook: (state, action) => {
            state.books.unshift(action.payload);
        }
    }
});

export const { addBook } = bookSlice.actions;
export default bookSlice.reducer;