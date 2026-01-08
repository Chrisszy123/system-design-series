import cors from "cors";
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

  // define schema
  const typeDefs = `
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User]
    user(id: ID!): User
  }
`;
  // mock data
  const users = [
    { id: "1", name: "Ada", email: "ada@example.com" },
    { id: "2", name: "Linus", email: "linus@example.com" },
  ];

  const resolvers = {
    Query: {
      users: () => users,
      user: (_, { id }) => users.find((u) => u.id === id),
    },
  };

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log(`🚀  Server ready at: ${url}`);
