import { graphql, buildSchema } from 'graphql';
import fs from 'fs';
import path from 'path';

// Define the GraphQL Schema
const schema = buildSchema(`
  type Profile {
    name: String!
    bio: String!
  }

  type Link {
    id: ID!
    title: String!
    url: String!
  }

  type Query {
    getProfile: Profile!
    getLinks: [Link!]!
  }

  type Mutation {
    updateProfile(name: String!, bio: String!): Profile!
    addLink(title: String!, url: String!): Link!
    deleteLink(id: ID!): Boolean!
    clearLinks: Boolean!
  }
`);

// Helper to get db path
const getDbPath = () => {
  return path.join(process.cwd(), 'src', 'data', 'db.json');
};

// Helper to read database
const readDb = () => {
  try {
    const filePath = getDbPath();
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    // Return default if file not found
    return {
      profile: { name: 'Alex Rivers', bio: 'Creator portfolio' },
      links: []
    };
  }
};

// Helper to write database
const writeDb = (data) => {
  const filePath = getDbPath();
  // Ensure directory exists
  const dirPath = path.dirname(filePath);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
};

// GraphQL Resolvers (Root Value)
const rootValue = {
  getProfile: () => {
    const db = readDb();
    return db.profile;
  },
  
  getLinks: () => {
    const db = readDb();
    return db.links;
  },

  updateProfile: ({ name, bio }) => {
    const db = readDb();
    db.profile = { name, bio };
    writeDb(db);
    return db.profile;
  },

  addLink: ({ title, url }) => {
    const db = readDb();
    const newLink = {
      id: Date.now().toString(),
      title,
      url
    };
    db.links.push(newLink);
    writeDb(db);
    return newLink;
  },

  deleteLink: ({ id }) => {
    const db = readDb();
    const originalLength = db.links.length;
    db.links = db.links.filter(link => link.id !== id);
    writeDb(db);
    return db.links.length < originalLength;
  },

  clearLinks: () => {
    const db = readDb();
    db.links = [];
    writeDb(db);
    return true;
  }
};

// Next.js POST request handler
export async function POST(request) {
  try {
    const { query, variables } = await request.json();
    
    // Execute GraphQL query
    const response = await graphql({
      schema,
      source: query,
      rootValue,
      variableValues: variables,
    });
    
    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ errors: [{ message: error.message }] }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}
