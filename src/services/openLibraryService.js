import axios from "axios";

/**
 * Interroge l'API publique Open Library pour rechercher des ouvrages techniques externes.
 */
export async function searchOpenLibraryBooks(query) {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const response = await axios.get("https://openlibrary.org/search.json", {
    params: {
      q: cleanQuery,
      limit: 9,
    },
    timeout: 12000,
  });

  if (!response?.data || !Array.isArray(response.data.docs)) {
    throw new Error("Format de réponse invalide reçu depuis Open Library.");
  }

  return response.data.docs.map((doc) => ({
    key: doc.key,
    title: doc.title || "Titre non renseigné",
    author: Array.isArray(doc.author_name)
      ? doc.author_name.slice(0, 2).join(", ")
      : "Auteur inconnu",
    year: doc.first_publish_year || "N/A",
    subjects: Array.isArray(doc.subject) ? doc.subject.slice(0, 3) : [],
    coverUrl: doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
      : null,
    openLibraryUrl: `https://openlibrary.org${doc.key}`,
  }));
}
