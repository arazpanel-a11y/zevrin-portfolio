export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          slug: string;
          status: "draft" | "published";
          featured: boolean;
          cover_url: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          status?: "draft" | "published";
          featured?: boolean;
          cover_url?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          status?: "draft" | "published";
          featured?: boolean;
          cover_url?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };

      project_translations: {
        Row: {
          id: string;
          project_id: string;
          locale: "fa" | "en";
          title: string;
          summary: string;
          content: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          locale: "fa" | "en";
          title: string;
          summary: string;
          content?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          locale?: "fa" | "en";
          title?: string;
          summary?: string;
          content?: string;
        };
        Relationships: [
          {
            foreignKeyName: "project_translations_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
        ];
      };

      posts: {
        Row: {
          id: string;
          slug: string;
          status: "draft" | "published";
          published_at: string | null;
          cover_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          status?: "draft" | "published";
          published_at?: string | null;
          cover_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          status?: "draft" | "published";
          published_at?: string | null;
          cover_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };

      post_translations: {
        Row: {
          id: string;
          post_id: string;
          locale: "fa" | "en";
          title: string;
          excerpt: string;
          content: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          locale: "fa" | "en";
          title: string;
          excerpt: string;
          content: string;
        };
        Update: {
          id?: string;
          post_id?: string;
          locale?: "fa" | "en";
          title?: string;
          excerpt?: string;
          content?: string;
        };
        Relationships: [
          {
            foreignKeyName: "post_translations_post_id_fkey";
            columns: ["post_id"];
            isOneToOne: false;
            referencedRelation: "posts";
            referencedColumns: ["id"];
          },
        ];
      };

      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          locale: "fa" | "en";
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          locale: "fa" | "en";
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          subject?: string;
          message?: string;
          locale?: "fa" | "en";
          created_at?: string;
        };
        Relationships: [];
      };
    };

    Views: {
      [_ in never]: never;
    };

    Functions: {
      [_ in never]: never;
    };

    Enums: {
      [_ in never]: never;
    };

    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
