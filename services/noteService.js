import { ID, Query } from "react-native-appwrite";
import databaseService from "./databaseService";

const dbId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const colId = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID;

const noteService = {
  async getNotes(userId) {
    if (!userId) {
      console.error("User ID is required to fetch notes.");
      return {
        data: [],
        error: "User ID is required to fetch notes.",
      };
    }

    try {
      const response = await databaseService.listDocuments(dbId, colId, [
        Query.equal("user_id", userId),
      ]);
      return response;
    } catch (error) {
      console.error("Error fetching notes:", error);
      return { data: [], error: error.message || "Failed to fetch notes." };
    }
  },

  async addNote(user_id, text) {
    if (!text) {
      return { error: "Note content cannot be empty." };
    }

    const newNote = {
      text,
      user_id,
    };
    const response = await databaseService.createDocument(
      dbId,
      colId,
      newNote,
      ID.unique()
    );
    if (response.error) {
      return { error: response.error };
    }

    return { data: response };
  },

  // Delete Note
  async deleteNote(id) {
    const response = await databaseService.deleteDocument(dbId, colId, id);
    if (response.error) {
      return { error: response.error };
    }

    return { success: true };
  },

  async updateNote(id, text) {
    if (!text) {
      return { error: "Note content cannot be empty." };
    }

    const updatedNote = {
      text,
    };
    const response = await databaseService.updateDocument(
      dbId,
      colId,
      id,
      updatedNote
    );
    if (response.error) {
      return { error: response.error };
    }

    return { data: response };
  },
};

export default noteService;
