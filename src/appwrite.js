import { Client, TablesDB, Query, ID, Permission, Role } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPRITE_DATABASE_ID;
const tableId = import.meta.env.VITE_APPRITE_TABLE_ID;

const client = new Client()
  .setEndpoint("https://nyc.cloud.appwrite.io/v1")
  .setProject(PROJECT_ID);

const tablesDB = new TablesDB(client);

export const updateSearchCount = async (searchTerm, movie) => {
  try {
    // 1. Use APPWRITE SDK to check if the search term exists in the database.

    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: tableId,
      queries: [Query.equal("searchTerm", searchTerm)],
    });

    // 2. If it does update the count

    if (result.rows.length > 0) {
      const row = result.rows[0];
      console.log(row.$id);
      await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: tableId,
        rowId: row.$id,
        data: {
          count: row.count + 1,
        },
      });
    } else {
      // 3. If it doesn't, create a new record with search term and count as 1

      await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: tableId,
        rowId: ID.unique(),
        data: {
          searchTerm: searchTerm,
          poster_url: `https://image.tmdb.org/t/p/w500/${movie.poster_path}`,
          movie_id: movie.id,
        },
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const getTrendingMovies = async () => {
  try {
    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: tableId,
      queries: [Query.orderDesc("count"), Query.limit(5)],
    });
    return result.rows;
  } catch (error) {
    console.error(error);
  }
};
