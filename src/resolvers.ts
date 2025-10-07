
type Book = {
  title: string;
  author: string;
};

const books: Book[] = [
  {
    title: 'The Awakening',
    author: 'Kate Chopin',
  },
  {
    title: 'City of Glass',
    author: 'Paul Auster',
  },
];

// Resolvers define how to fetch the types defined in your schema.
// This resolver retrieves books from the "books" array above.
const resolvers = {
  Query: {
    books: (): Book[] => books,
  },
  Mutation: {
    addBook: (_: any, {newBook}: {newBook: Book}): Book => {
      books.push(newBook);
      return newBook;
    }
  }
};

export { resolvers };
