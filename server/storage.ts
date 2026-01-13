import { users, conversations, messages, favorites, userPreferences, type User, type InsertUser, type Conversation, type InsertConversation, type Message, type InsertMessage, type Favorite, type InsertFavorite, type UserPreference, type InsertUserPreference } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getConversation(id: number): Promise<Conversation | undefined>;
  getAllConversations(): Promise<Conversation[]>;
  createConversation(title: string): Promise<Conversation>;
  deleteConversation(id: number): Promise<void>;
  
  getMessagesByConversation(conversationId: number): Promise<Message[]>;
  createMessage(conversationId: number, role: string, content: string): Promise<Message>;
  
  getAllFavorites(): Promise<Favorite[]>;
  getFavorite(id: number): Promise<Favorite | undefined>;
  createFavorite(favorite: InsertFavorite): Promise<Favorite>;
  updateFavoriteNote(id: number, note: string): Promise<Favorite | undefined>;
  deleteFavorite(id: number): Promise<void>;
  
  getPreference(key: string): Promise<UserPreference | undefined>;
  setPreference(key: string, value: string): Promise<UserPreference>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getConversation(id: number): Promise<Conversation | undefined> {
    const [conversation] = await db.select().from(conversations).where(eq(conversations.id, id));
    return conversation || undefined;
  }

  async getAllConversations(): Promise<Conversation[]> {
    return db.select().from(conversations).orderBy(desc(conversations.createdAt));
  }

  async createConversation(title: string): Promise<Conversation> {
    const [conversation] = await db.insert(conversations).values({ title }).returning();
    return conversation;
  }

  async deleteConversation(id: number): Promise<void> {
    await db.delete(messages).where(eq(messages.conversationId, id));
    await db.delete(conversations).where(eq(conversations.id, id));
  }

  async getMessagesByConversation(conversationId: number): Promise<Message[]> {
    return db.select().from(messages).where(eq(messages.conversationId, conversationId)).orderBy(messages.createdAt);
  }

  async createMessage(conversationId: number, role: string, content: string): Promise<Message> {
    const [message] = await db.insert(messages).values({ conversationId, role, content }).returning();
    return message;
  }

  async getAllFavorites(): Promise<Favorite[]> {
    return db.select().from(favorites).orderBy(desc(favorites.createdAt));
  }

  async getFavorite(id: number): Promise<Favorite | undefined> {
    const [favorite] = await db.select().from(favorites).where(eq(favorites.id, id));
    return favorite || undefined;
  }

  async createFavorite(favorite: InsertFavorite): Promise<Favorite> {
    const [newFavorite] = await db.insert(favorites).values(favorite).returning();
    return newFavorite;
  }

  async updateFavoriteNote(id: number, note: string): Promise<Favorite | undefined> {
    const [updated] = await db.update(favorites).set({ note }).where(eq(favorites.id, id)).returning();
    return updated || undefined;
  }

  async deleteFavorite(id: number): Promise<void> {
    await db.delete(favorites).where(eq(favorites.id, id));
  }

  async getPreference(key: string): Promise<UserPreference | undefined> {
    const [pref] = await db.select().from(userPreferences).where(eq(userPreferences.key, key));
    return pref || undefined;
  }

  async setPreference(key: string, value: string): Promise<UserPreference> {
    const existing = await this.getPreference(key);
    if (existing) {
      const [updated] = await db.update(userPreferences).set({ value }).where(eq(userPreferences.key, key)).returning();
      return updated;
    }
    const [newPref] = await db.insert(userPreferences).values({ key, value }).returning();
    return newPref;
  }
}

export const storage = new DatabaseStorage();
