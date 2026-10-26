export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      album_books: {
        Row: {
          archived: boolean
          cover_material: string
          cover_path: string | null
          created_at: string
          created_by: string | null
          ends_on: string | null
          id: string
          paper: string
          position: number
          scope: string
          starts_on: string | null
          title: string
          trip_id: string | null
          updated_at: string
        }
        Insert: {
          archived?: boolean
          cover_material?: string
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          ends_on?: string | null
          id?: string
          paper?: string
          position?: number
          scope?: string
          starts_on?: string | null
          title?: string
          trip_id?: string | null
          updated_at?: string
        }
        Update: {
          archived?: boolean
          cover_material?: string
          cover_path?: string | null
          created_at?: string
          created_by?: string | null
          ends_on?: string | null
          id?: string
          paper?: string
          position?: number
          scope?: string
          starts_on?: string | null
          title?: string
          trip_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "album_books_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      album_pages: {
        Row: {
          book_id: string
          created_at: string
          id: string
          on_date: string | null
          position: number
          title: string | null
          updated_at: string
        }
        Insert: {
          book_id: string
          created_at?: string
          id?: string
          on_date?: string | null
          position?: number
          title?: string | null
          updated_at?: string
        }
        Update: {
          book_id?: string
          created_at?: string
          id?: string
          on_date?: string | null
          position?: number
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "album_pages_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "album_books"
            referencedColumns: ["id"]
          },
        ]
      }
      album_photos: {
        Row: {
          blur: string | null
          book_id: string | null
          caption: string | null
          created_at: string
          created_by: string
          height: number | null
          id: string
          image_path: string | null
          rotation: number
          scale: number
          source: string
          updated_at: string
          width: number | null
          x: number
          y: number
        }
        Insert: {
          blur?: string | null
          book_id?: string | null
          caption?: string | null
          created_at?: string
          created_by?: string
          height?: number | null
          id?: string
          image_path?: string | null
          rotation?: number
          scale?: number
          source?: string
          updated_at?: string
          width?: number | null
          x?: number
          y?: number
        }
        Update: {
          blur?: string | null
          book_id?: string | null
          caption?: string | null
          created_at?: string
          created_by?: string
          height?: number | null
          id?: string
          image_path?: string | null
          rotation?: number
          scale?: number
          source?: string
          updated_at?: string
          width?: number | null
          x?: number
          y?: number
        }
        Relationships: [
          {
            foreignKeyName: "album_photos_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "album_books"
            referencedColumns: ["id"]
          },
        ]
      }
      album_placements: {
        Row: {
          body: string | null
          caption: string | null
          created_at: string
          created_by: string
          crop_x: number
          crop_y: number
          crop_zoom: number
          font_family: string
          font_size: number
          font_weight: number
          frame: string
          frame_color: string
          id: string
          kind: string
          mat_width: string
          page_id: string
          photo_id: string | null
          rotation: number
          scale: number
          shape: string
          updated_at: string
          x: number
          y: number
          z: number
        }
        Insert: {
          body?: string | null
          caption?: string | null
          created_at?: string
          created_by?: string
          crop_x?: number
          crop_y?: number
          crop_zoom?: number
          font_family?: string
          font_size?: number
          font_weight?: number
          frame?: string
          frame_color?: string
          id?: string
          kind?: string
          mat_width?: string
          page_id: string
          photo_id?: string | null
          rotation?: number
          scale?: number
          shape?: string
          updated_at?: string
          x?: number
          y?: number
          z?: number
        }
        Update: {
          body?: string | null
          caption?: string | null
          created_at?: string
          created_by?: string
          crop_x?: number
          crop_y?: number
          crop_zoom?: number
          font_family?: string
          font_size?: number
          font_weight?: number
          frame?: string
          frame_color?: string
          id?: string
          kind?: string
          mat_width?: string
          page_id?: string
          photo_id?: string | null
          rotation?: number
          scale?: number
          shape?: string
          updated_at?: string
          x?: number
          y?: number
          z?: number
        }
        Relationships: [
          {
            foreignKeyName: "album_placements_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "album_pages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "album_placements_photo_id_fkey"
            columns: ["photo_id"]
            isOneToOne: false
            referencedRelation: "album_photos"
            referencedColumns: ["id"]
          },
        ]
      }
      app_opens: {
        Row: {
          id: string
          opened_at: string
          user_id: string
        }
        Insert: {
          id?: string
          opened_at?: string
          user_id?: string
        }
        Update: {
          id?: string
          opened_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bets: {
        Row: {
          day: string
          id: string
          kickoff: string | null
          note: string | null
          odds: number | null
          payout_cents: number | null
          payout_clp: number | null
          pick: string
          placed_at: string
          settled_at: string | null
          sport: string | null
          stake_cents: number
          stake_clp: number | null
          status: string
        }
        Insert: {
          day: string
          id?: string
          kickoff?: string | null
          note?: string | null
          odds?: number | null
          payout_cents?: number | null
          payout_clp?: number | null
          pick: string
          placed_at?: string
          settled_at?: string | null
          sport?: string | null
          stake_cents: number
          stake_clp?: number | null
          status?: string
        }
        Update: {
          day?: string
          id?: string
          kickoff?: string | null
          note?: string | null
          odds?: number | null
          payout_cents?: number | null
          payout_clp?: number | null
          pick?: string
          placed_at?: string
          settled_at?: string | null
          sport?: string | null
          stake_cents?: number
          stake_clp?: number | null
          status?: string
        }
        Relationships: []
      }
      budget_lines: {
        Row: {
          created_at: string
          currency: string
          id: string
          label: string | null
          planned_amount: number
          position: number
          spent_amount: number
          sprint_id: string
        }
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          label?: string | null
          planned_amount?: number
          position?: number
          spent_amount?: number
          sprint_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          label?: string | null
          planned_amount?: number
          position?: number
          spent_amount?: number
          sprint_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "budget_lines_sprint_id_fkey"
            columns: ["sprint_id"]
            isOneToOne: false
            referencedRelation: "budget_sprints"
            referencedColumns: ["id"]
          },
        ]
      }
      budget_sprints: {
        Row: {
          anchor_date: string | null
          created_at: string
          created_by: string
          id: string
          name: string
          position: number
          trip_id: string
        }
        Insert: {
          anchor_date?: string | null
          created_at?: string
          created_by?: string
          id?: string
          name: string
          position?: number
          trip_id: string
        }
        Update: {
          anchor_date?: string | null
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          position?: number
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "budget_sprints_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      chalkboard_notes: {
        Row: {
          author: string
          body: string
          color: string
          created_at: string
          id: string
          rotation: number
          scale: number
          width: number | null
          x: number
          y: number
        }
        Insert: {
          author?: string
          body: string
          color?: string
          created_at?: string
          id?: string
          rotation?: number
          scale?: number
          width?: number | null
          x?: number
          y?: number
        }
        Update: {
          author?: string
          body?: string
          color?: string
          created_at?: string
          id?: string
          rotation?: number
          scale?: number
          width?: number | null
          x?: number
          y?: number
        }
        Relationships: []
      }
      couple: {
        Row: {
          anniversary_day: number
          changelog_announced_key: string | null
          created_at: string
          id: boolean
          relationship_start_date: string | null
          updated_at: string
        }
        Insert: {
          anniversary_day?: number
          changelog_announced_key?: string | null
          created_at?: string
          id?: boolean
          relationship_start_date?: string | null
          updated_at?: string
        }
        Update: {
          anniversary_day?: number
          changelog_announced_key?: string | null
          created_at?: string
          id?: boolean
          relationship_start_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      couple_members: {
        Row: {
          changelog_seen_key: string | null
          city: string | null
          country: string | null
          created_at: string
          currency_from: string | null
          display_name: string
          emoji: string | null
          home_timezone: string | null
          is_admin: boolean
          last_seen_at: string | null
          lat: number | null
          learning_language: string | null
          lng: number | null
          native_language: string | null
          preferred_currency: string | null
          role: string | null
          timezone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          changelog_seen_key?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          currency_from?: string | null
          display_name: string
          emoji?: string | null
          home_timezone?: string | null
          is_admin?: boolean
          last_seen_at?: string | null
          lat?: number | null
          learning_language?: string | null
          lng?: number | null
          native_language?: string | null
          preferred_currency?: string | null
          role?: string | null
          timezone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          changelog_seen_key?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          currency_from?: string | null
          display_name?: string
          emoji?: string | null
          home_timezone?: string | null
          is_admin?: boolean
          last_seen_at?: string | null
          lat?: number | null
          learning_language?: string | null
          lng?: number | null
          native_language?: string | null
          preferred_currency?: string | null
          role?: string | null
          timezone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      currency_rates: {
        Row: {
          base: string
          fetched_at: string
          quote: string
          rate: number
        }
        Insert: {
          base: string
          fetched_at?: string
          quote: string
          rate: number
        }
        Update: {
          base?: string
          fetched_at?: string
          quote?: string
          rate?: number
        }
        Relationships: []
      }
      date_photos: {
        Row: {
          caption: string | null
          created_at: string
          created_by: string
          date_id: string
          id: string
          image_path: string
        }
        Insert: {
          caption?: string | null
          created_at?: string
          created_by?: string
          date_id: string
          id?: string
          image_path: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          created_by?: string
          date_id?: string
          id?: string
          image_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "date_photos_date_id_fkey"
            columns: ["date_id"]
            isOneToOne: false
            referencedRelation: "dates"
            referencedColumns: ["id"]
          },
        ]
      }
      date_ratings: {
        Row: {
          date_id: string
          review: string | null
          stars: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          date_id: string
          review?: string | null
          stars?: number | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          date_id?: string
          review?: string | null
          stars?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "date_ratings_date_id_fkey"
            columns: ["date_id"]
            isOneToOne: false
            referencedRelation: "dates"
            referencedColumns: ["id"]
          },
        ]
      }
      dates: {
        Row: {
          budget_amount: number | null
          budget_currency: string | null
          category: string | null
          created_at: string
          created_by: string
          id: string
          notes: string | null
          place: string | null
          scheduled_at: string | null
          status: string
          title: string
          updated_at: string
          what_we_ate: string | null
        }
        Insert: {
          budget_amount?: number | null
          budget_currency?: string | null
          category?: string | null
          created_at?: string
          created_by?: string
          id?: string
          notes?: string | null
          place?: string | null
          scheduled_at?: string | null
          status?: string
          title: string
          updated_at?: string
          what_we_ate?: string | null
        }
        Update: {
          budget_amount?: number | null
          budget_currency?: string | null
          category?: string | null
          created_at?: string
          created_by?: string
          id?: string
          notes?: string | null
          place?: string | null
          scheduled_at?: string | null
          status?: string
          title?: string
          updated_at?: string
          what_we_ate?: string | null
        }
        Relationships: []
      }
      deck_cards: {
        Row: {
          correct: Json | null
          created_at: string
          deck_id: string
          id: string
          position: number
          prompt: Json
        }
        Insert: {
          correct?: Json | null
          created_at?: string
          deck_id: string
          id?: string
          position?: number
          prompt?: Json
        }
        Update: {
          correct?: Json | null
          created_at?: string
          deck_id?: string
          id?: string
          position?: number
          prompt?: Json
        }
        Relationships: [
          {
            foreignKeyName: "deck_cards_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      deck_responses: {
        Row: {
          answer: Json
          answered_at: string
          card_id: string
          correct: boolean | null
          deck_id: string
          id: string
          user_id: string
        }
        Insert: {
          answer: Json
          answered_at?: string
          card_id: string
          correct?: boolean | null
          deck_id: string
          id?: string
          user_id?: string
        }
        Update: {
          answer?: Json
          answered_at?: string
          card_id?: string
          correct?: boolean | null
          deck_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deck_responses_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "deck_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deck_responses_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "decks"
            referencedColumns: ["id"]
          },
        ]
      }
      decks: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          kind: string
          mode: string
          reveal_when_both: boolean
          slug: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          kind: string
          mode: string
          reveal_when_both?: boolean
          slug?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          kind?: string
          mode?: string
          reveal_when_both?: boolean
          slug?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      flowers: {
        Row: {
          created_at: string
          given_by: string | null
          id: string
          image_path: string | null
          note: string | null
          occasion_date: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          given_by?: string | null
          id?: string
          image_path?: string | null
          note?: string | null
          occasion_date: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          given_by?: string | null
          id?: string
          image_path?: string | null
          note?: string | null
          occasion_date?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      habit_cheat_days: {
        Row: {
          created_at: string
          day: string
          set_by: string | null
        }
        Insert: {
          created_at?: string
          day: string
          set_by?: string | null
        }
        Update: {
          created_at?: string
          day?: string
          set_by?: string | null
        }
        Relationships: []
      }
      habit_entries: {
        Row: {
          created_at: string
          day: string
          habit_id: string
          id: string
          marked_by: string
          revoked_at: string | null
          revoked_by: string | null
        }
        Insert: {
          created_at?: string
          day: string
          habit_id: string
          id?: string
          marked_by?: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Update: {
          created_at?: string
          day?: string
          habit_id?: string
          id?: string
          marked_by?: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "habit_entries_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      habit_nudges: {
        Row: {
          day: string
          kind: string
          sent_at: string | null
          slot_at: string
          user_id: string
        }
        Insert: {
          day: string
          kind: string
          sent_at?: string | null
          slot_at: string
          user_id: string
        }
        Update: {
          day?: string
          kind?: string
          sent_at?: string | null
          slot_at?: string
          user_id?: string
        }
        Relationships: []
      }
      habit_reminders: {
        Row: {
          day: string
          kind: string
          sent_at: string
          user_id: string
        }
        Insert: {
          day: string
          kind: string
          sent_at?: string
          user_id: string
        }
        Update: {
          day?: string
          kind?: string
          sent_at?: string
          user_id?: string
        }
        Relationships: []
      }
      habits: {
        Row: {
          archived_at: string | null
          created_at: string
          effective_from: string
          emoji: string
          id: string
          kind: string
          schedule: string
          slot: number
          target_per_week: number
          title: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          archived_at?: string | null
          created_at?: string
          effective_from?: string
          emoji?: string
          id?: string
          kind?: string
          schedule?: string
          slot?: number
          target_per_week?: number
          title: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          effective_from?: string
          emoji?: string
          id?: string
          kind?: string
          schedule?: string
          slot?: number
          target_per_week?: number
          title?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      hard_days: {
        Row: {
          day: string
          hard_day: boolean
          hard_day_at: string | null
          note: string | null
          user_id: string
        }
        Insert: {
          day: string
          hard_day?: boolean
          hard_day_at?: string | null
          note?: string | null
          user_id: string
        }
        Update: {
          day?: string
          hard_day?: boolean
          hard_day_at?: string | null
          note?: string | null
          user_id?: string
        }
        Relationships: []
      }
      know_me_answers: {
        Row: {
          day_id: string
          guess_choice: string
          id: string
          own_choice: string
          reaction_path: string | null
          submitted_at: string
          user_id: string
        }
        Insert: {
          day_id: string
          guess_choice: string
          id?: string
          own_choice: string
          reaction_path?: string | null
          submitted_at?: string
          user_id?: string
        }
        Update: {
          day_id?: string
          guess_choice?: string
          id?: string
          own_choice?: string
          reaction_path?: string | null
          submitted_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "know_me_answers_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "know_me_days"
            referencedColumns: ["id"]
          },
        ]
      }
      know_me_days: {
        Row: {
          couple_day: string
          created_at: string
          id: string
          question_id: string
          slot: number
        }
        Insert: {
          couple_day: string
          created_at?: string
          id?: string
          question_id: string
          slot?: number
        }
        Update: {
          couple_day?: string
          created_at?: string
          id?: string
          question_id?: string
          slot?: number
        }
        Relationships: [
          {
            foreignKeyName: "know_me_days_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "know_me_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      know_me_presence: {
        Row: {
          day_id: string
          id: string
          submitted_at: string
          user_id: string
        }
        Insert: {
          day_id: string
          id?: string
          submitted_at?: string
          user_id?: string
        }
        Update: {
          day_id?: string
          id?: string
          submitted_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "know_me_presence_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "know_me_days"
            referencedColumns: ["id"]
          },
        ]
      }
      know_me_questions: {
        Row: {
          active: boolean
          category: string
          created_at: string
          created_by: string | null
          id: string
          is_custom: boolean
          options: Json
          prompt: string
        }
        Insert: {
          active?: boolean
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_custom?: boolean
          options: Json
          prompt: string
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_custom?: boolean
          options?: Json
          prompt?: string
        }
        Relationships: []
      }
      lang_alphabet: {
        Row: {
          audio_path: string | null
          example_translation_en: string | null
          example_translation_es: string | null
          example_word: string | null
          id: string
          letter: string
          lower: string
          name_en: string | null
          name_es: string | null
          position: number
          script: string
          sound_hint_en: string | null
          sound_hint_es: string | null
          updated_at: string
        }
        Insert: {
          audio_path?: string | null
          example_translation_en?: string | null
          example_translation_es?: string | null
          example_word?: string | null
          id?: string
          letter: string
          lower: string
          name_en?: string | null
          name_es?: string | null
          position?: number
          script?: string
          sound_hint_en?: string | null
          sound_hint_es?: string | null
          updated_at?: string
        }
        Update: {
          audio_path?: string | null
          example_translation_en?: string | null
          example_translation_es?: string | null
          example_word?: string | null
          id?: string
          letter?: string
          lower?: string
          name_en?: string | null
          name_es?: string | null
          position?: number
          script?: string
          sound_hint_en?: string | null
          sound_hint_es?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lang_attempts: {
        Row: {
          answer: Json
          answered_at: string
          attempt_no: number
          correct: boolean | null
          exercise_id: string
          id: string
          score: number | null
          teacher_audio_path: string | null
          teacher_note: string | null
          teacher_score: number | null
          user_id: string
        }
        Insert: {
          answer: Json
          answered_at?: string
          attempt_no?: number
          correct?: boolean | null
          exercise_id: string
          id?: string
          score?: number | null
          teacher_audio_path?: string | null
          teacher_note?: string | null
          teacher_score?: number | null
          user_id?: string
        }
        Update: {
          answer?: Json
          answered_at?: string
          attempt_no?: number
          correct?: boolean | null
          exercise_id?: string
          id?: string
          score?: number | null
          teacher_audio_path?: string | null
          teacher_note?: string | null
          teacher_score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_attempts_exercise_id_fkey"
            columns: ["exercise_id"]
            isOneToOne: false
            referencedRelation: "lang_exercises"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_block_vocab: {
        Row: {
          block_id: string
          position: number
          vocab_id: string
        }
        Insert: {
          block_id: string
          position?: number
          vocab_id: string
        }
        Update: {
          block_id?: string
          position?: number
          vocab_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_block_vocab_block_id_fkey"
            columns: ["block_id"]
            isOneToOne: false
            referencedRelation: "lang_blocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lang_block_vocab_vocab_id_fkey"
            columns: ["vocab_id"]
            isOneToOne: false
            referencedRelation: "lang_vocab"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_blocks: {
        Row: {
          body_en: string | null
          body_es: string | null
          body_ru: string | null
          created_at: string
          data: Json
          id: string
          kind: string
          lesson_id: string
          position: number
          updated_at: string
        }
        Insert: {
          body_en?: string | null
          body_es?: string | null
          body_ru?: string | null
          created_at?: string
          data?: Json
          id?: string
          kind: string
          lesson_id: string
          position?: number
          updated_at?: string
        }
        Update: {
          body_en?: string | null
          body_es?: string | null
          body_ru?: string | null
          created_at?: string
          data?: Json
          id?: string
          kind?: string
          lesson_id?: string
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_blocks_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lang_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_courses: {
        Row: {
          archived: boolean
          cover_path: string | null
          created_at: string
          created_by: string
          description: string | null
          emoji: string | null
          id: string
          position: number
          target_lang: string
          title: string
          updated_at: string
        }
        Insert: {
          archived?: boolean
          cover_path?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          emoji?: string | null
          id?: string
          position?: number
          target_lang?: string
          title: string
          updated_at?: string
        }
        Update: {
          archived?: boolean
          cover_path?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          emoji?: string | null
          id?: string
          position?: number
          target_lang?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lang_exercises: {
        Row: {
          answer: Json | null
          block_id: string | null
          created_at: string
          id: string
          kind: string
          lesson_id: string
          media_id: string | null
          payload: Json
          points: number
          position: number
          prompt_en: string | null
          prompt_es: string | null
          prompt_ru: string | null
          updated_at: string
        }
        Insert: {
          answer?: Json | null
          block_id?: string | null
          created_at?: string
          id?: string
          kind: string
          lesson_id: string
          media_id?: string | null
          payload?: Json
          points?: number
          position?: number
          prompt_en?: string | null
          prompt_es?: string | null
          prompt_ru?: string | null
          updated_at?: string
        }
        Update: {
          answer?: Json | null
          block_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          lesson_id?: string
          media_id?: string | null
          payload?: Json
          points?: number
          position?: number
          prompt_en?: string | null
          prompt_es?: string | null
          prompt_ru?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_exercises_block_id_fkey"
            columns: ["block_id"]
            isOneToOne: false
            referencedRelation: "lang_blocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lang_exercises_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lang_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lang_exercises_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "lang_media"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_lesson_progress: {
        Row: {
          graded_at: string | null
          lesson_id: string
          opened_at: string | null
          score: number | null
          status: string
          submitted_at: string | null
          teacher_audio_path: string | null
          teacher_note: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          graded_at?: string | null
          lesson_id: string
          opened_at?: string | null
          score?: number | null
          status?: string
          submitted_at?: string | null
          teacher_audio_path?: string | null
          teacher_note?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          graded_at?: string | null
          lesson_id?: string
          opened_at?: string | null
          score?: number | null
          status?: string
          submitted_at?: string | null
          teacher_audio_path?: string | null
          teacher_note?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lang_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_lessons: {
        Row: {
          created_at: string
          created_by: string | null
          deleted_at: string | null
          due_on: string | null
          est_minutes: number | null
          id: string
          kind: string
          position: number
          status: string
          subtitle: string | null
          title: string
          unit_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          due_on?: string | null
          est_minutes?: number | null
          id?: string
          kind?: string
          position?: number
          status?: string
          subtitle?: string | null
          title: string
          unit_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          due_on?: string | null
          est_minutes?: number | null
          id?: string
          kind?: string
          position?: number
          status?: string
          subtitle?: string | null
          title?: string
          unit_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_lessons_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "lang_units"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_media: {
        Row: {
          course_id: string
          created_at: string
          created_by: string
          duration_ms: number | null
          id: string
          kind: string
          lesson_id: string | null
          mime: string | null
          poster_path: string | null
          size_bytes: number | null
          storage_path: string | null
          title: string | null
          url: string | null
        }
        Insert: {
          course_id: string
          created_at?: string
          created_by?: string
          duration_ms?: number | null
          id?: string
          kind: string
          lesson_id?: string | null
          mime?: string | null
          poster_path?: string | null
          size_bytes?: number | null
          storage_path?: string | null
          title?: string | null
          url?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string
          created_by?: string
          duration_ms?: number | null
          id?: string
          kind?: string
          lesson_id?: string | null
          mime?: string | null
          poster_path?: string | null
          size_bytes?: number | null
          storage_path?: string | null
          title?: string | null
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lang_media_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lang_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lang_media_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lang_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_units: {
        Row: {
          course_id: string
          created_at: string
          id: string
          position: number
          title: string
        }
        Insert: {
          course_id: string
          created_at?: string
          id?: string
          position?: number
          title: string
        }
        Update: {
          course_id?: string
          created_at?: string
          id?: string
          position?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_units_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "lang_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_vocab: {
        Row: {
          audio_path: string | null
          created_at: string
          created_by: string
          deleted_at: string | null
          en: string | null
          es: string | null
          id: string
          legacy_phrase_id: string | null
          notes_en: string | null
          notes_es: string | null
          notes_ru: string | null
          part_of_speech: string | null
          ru: string | null
          stress: string | null
          tags: string[]
          term_lang: string
          transliteration: string | null
          updated_at: string
        }
        Insert: {
          audio_path?: string | null
          created_at?: string
          created_by?: string
          deleted_at?: string | null
          en?: string | null
          es?: string | null
          id?: string
          legacy_phrase_id?: string | null
          notes_en?: string | null
          notes_es?: string | null
          notes_ru?: string | null
          part_of_speech?: string | null
          ru?: string | null
          stress?: string | null
          tags?: string[]
          term_lang?: string
          transliteration?: string | null
          updated_at?: string
        }
        Update: {
          audio_path?: string | null
          created_at?: string
          created_by?: string
          deleted_at?: string | null
          en?: string | null
          es?: string | null
          id?: string
          legacy_phrase_id?: string | null
          notes_en?: string | null
          notes_es?: string | null
          notes_ru?: string | null
          part_of_speech?: string | null
          ru?: string | null
          stress?: string | null
          tags?: string[]
          term_lang?: string
          transliteration?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_vocab_legacy_phrase_id_fkey"
            columns: ["legacy_phrase_id"]
            isOneToOne: true
            referencedRelation: "phrases"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_vocab_reviews: {
        Row: {
          due_on: string
          ease: number
          interval_days: number
          lapses: number
          last_grade: number | null
          last_seen_at: string | null
          reps: number
          updated_at: string
          user_id: string
          vocab_id: string
        }
        Insert: {
          due_on?: string
          ease?: number
          interval_days?: number
          lapses?: number
          last_grade?: number | null
          last_seen_at?: string | null
          reps?: number
          updated_at?: string
          user_id?: string
          vocab_id: string
        }
        Update: {
          due_on?: string
          ease?: number
          interval_days?: number
          lapses?: number
          last_grade?: number | null
          last_seen_at?: string | null
          reps?: number
          updated_at?: string
          user_id?: string
          vocab_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_vocab_reviews_vocab_id_fkey"
            columns: ["vocab_id"]
            isOneToOne: false
            referencedRelation: "lang_vocab"
            referencedColumns: ["id"]
          },
        ]
      }
      lang_voice: {
        Row: {
          audio_path: string
          created_at: string
          id: string
          reply_to: string | null
          user_id: string
          vocab_id: string
        }
        Insert: {
          audio_path: string
          created_at?: string
          id?: string
          reply_to?: string | null
          user_id?: string
          vocab_id: string
        }
        Update: {
          audio_path?: string
          created_at?: string
          id?: string
          reply_to?: string | null
          user_id?: string
          vocab_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lang_voice_reply_to_fkey"
            columns: ["reply_to"]
            isOneToOne: false
            referencedRelation: "lang_voice"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lang_voice_vocab_id_fkey"
            columns: ["vocab_id"]
            isOneToOne: false
            referencedRelation: "lang_vocab"
            referencedColumns: ["id"]
          },
        ]
      }
      language_decks: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          emoji: string | null
          id: string
          language: string
          title: string
        }
        Insert: {
          created_at?: string
          created_by?: string
          description?: string | null
          emoji?: string | null
          id?: string
          language: string
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          emoji?: string | null
          id?: string
          language?: string
          title?: string
        }
        Relationships: []
      }
      love_phrases: {
        Row: {
          created_at: string
          enabled: boolean
          gender: string
          id: string
          position: number
          text: string
          updated_at: string
          weight: number
        }
        Insert: {
          created_at?: string
          enabled?: boolean
          gender?: string
          id?: string
          position?: number
          text: string
          updated_at?: string
          weight?: number
        }
        Update: {
          created_at?: string
          enabled?: boolean
          gender?: string
          id?: string
          position?: number
          text?: string
          updated_at?: string
          weight?: number
        }
        Relationships: []
      }
      money_ledger: {
        Row: {
          amount_cents: number
          bet_id: string | null
          created_at: string
          day: string
          direction: string
          habit_id: string | null
          id: string
          reason: string
          user_id: string
        }
        Insert: {
          amount_cents: number
          bet_id?: string | null
          created_at?: string
          day: string
          direction: string
          habit_id?: string | null
          id?: string
          reason: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          bet_id?: string | null
          created_at?: string
          day?: string
          direction?: string
          habit_id?: string | null
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "five_ledger_bet_id_fkey"
            columns: ["bet_id"]
            isOneToOne: false
            referencedRelation: "bets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "money_ledger_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      money_pauses: {
        Row: {
          created_at: string
          from_day: string
          id: string
          reason: string
          to_day: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          from_day: string
          id?: string
          reason?: string
          to_day?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          from_day?: string
          id?: string
          reason?: string
          to_day?: string | null
          user_id?: string
        }
        Relationships: []
      }
      money_settings: {
        Row: {
          active: boolean
          bet_cents: number
          gift_cents: number
          started_on: string
          updated_at: string
          user_id: string
        }
        Insert: {
          active?: boolean
          bet_cents?: number
          gift_cents?: number
          started_on?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          bet_cents?: number
          gift_cents?: number
          started_on?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      packing_items: {
        Row: {
          assigned_to: string | null
          category: string | null
          created_at: string
          created_by: string
          id: string
          label: string
          packed: boolean
          position: number
          trip_id: string
        }
        Insert: {
          assigned_to?: string | null
          category?: string | null
          created_at?: string
          created_by?: string
          id?: string
          label: string
          packed?: boolean
          position?: number
          trip_id: string
        }
        Update: {
          assigned_to?: string | null
          category?: string | null
          created_at?: string
          created_by?: string
          id?: string
          label?: string
          packed?: boolean
          position?: number
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "packing_items_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      phrase_reviews: {
        Row: {
          due_on: string
          ease: number
          interval_days: number
          lapses: number
          last_grade: number | null
          last_seen_at: string | null
          phrase_id: string
          reps: number
          updated_at: string
          user_id: string
        }
        Insert: {
          due_on?: string
          ease?: number
          interval_days?: number
          lapses?: number
          last_grade?: number | null
          last_seen_at?: string | null
          phrase_id: string
          reps?: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          due_on?: string
          ease?: number
          interval_days?: number
          lapses?: number
          last_grade?: number | null
          last_seen_at?: string | null
          phrase_id?: string
          reps?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "phrase_reviews_phrase_id_fkey"
            columns: ["phrase_id"]
            isOneToOne: false
            referencedRelation: "phrases"
            referencedColumns: ["id"]
          },
        ]
      }
      phrases: {
        Row: {
          added_by: string
          audio_path: string | null
          category: string | null
          created_at: string
          deck_id: string | null
          example: string | null
          id: string
          language: string
          notes: string | null
          position: number
          text: string
          translation: string | null
          transliteration: string | null
        }
        Insert: {
          added_by?: string
          audio_path?: string | null
          category?: string | null
          created_at?: string
          deck_id?: string | null
          example?: string | null
          id?: string
          language: string
          notes?: string | null
          position?: number
          text: string
          translation?: string | null
          transliteration?: string | null
        }
        Update: {
          added_by?: string
          audio_path?: string | null
          category?: string | null
          created_at?: string
          deck_id?: string | null
          example?: string | null
          id?: string
          language?: string
          notes?: string | null
          position?: number
          text?: string
          translation?: string | null
          transliteration?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "phrases_deck_id_fkey"
            columns: ["deck_id"]
            isOneToOne: false
            referencedRelation: "language_decks"
            referencedColumns: ["id"]
          },
        ]
      }
      polaroid_reminders: {
        Row: {
          day: string
          kind: string
          sent_at: string
          user_id: string
        }
        Insert: {
          day: string
          kind: string
          sent_at?: string
          user_id: string
        }
        Update: {
          day?: string
          kind?: string
          sent_at?: string
          user_id?: string
        }
        Relationships: []
      }
      polaroids: {
        Row: {
          caption: string | null
          created_at: string
          day: string
          id: string
          image_path: string
          is_shared: boolean
          taken_by: string
          updated_at: string
          user_id: string
        }
        Insert: {
          caption?: string | null
          created_at?: string
          day: string
          id?: string
          image_path: string
          is_shared?: boolean
          taken_by?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          day?: string
          id?: string
          image_path?: string
          is_shared?: boolean
          taken_by?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_agent: string | null
          user_id: string
        }
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_agent?: string | null
          user_id?: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      scavenger_cards: {
        Row: {
          card_image_path: string | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          points: number
          position: number
          title: string
          trip_id: string | null
        }
        Insert: {
          card_image_path?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          points?: number
          position?: number
          title: string
          trip_id?: string | null
        }
        Update: {
          card_image_path?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          points?: number
          position?: number
          title?: string
          trip_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scavenger_cards_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      scavenger_claims: {
        Row: {
          accepted: boolean
          card_id: string
          claimed_at: string
          claimed_by: string
          dismissed: boolean
          image_path: string | null
          note: string | null
          rated_at: string | null
          rated_by: string | null
          stars: number | null
        }
        Insert: {
          accepted?: boolean
          card_id: string
          claimed_at?: string
          claimed_by?: string
          dismissed?: boolean
          image_path?: string | null
          note?: string | null
          rated_at?: string | null
          rated_by?: string | null
          stars?: number | null
        }
        Update: {
          accepted?: boolean
          card_id?: string
          claimed_at?: string
          claimed_by?: string
          dismissed?: boolean
          image_path?: string | null
          note?: string | null
          rated_at?: string | null
          rated_by?: string | null
          stars?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "scavenger_claims_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: true
            referencedRelation: "scavenger_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      together_periods: {
        Row: {
          created_at: string
          ends_on: string
          id: string
          starts_on: string
          timezone: string
        }
        Insert: {
          created_at?: string
          ends_on: string
          id?: string
          starts_on: string
          timezone: string
        }
        Update: {
          created_at?: string
          ends_on?: string
          id?: string
          starts_on?: string
          timezone?: string
        }
        Relationships: []
      }
      tree_milestones: {
        Row: {
          achieved_at: string
          couple_day: string
          created_at: string
          created_by: string
          emoji: string | null
          id: string
          kind: string
          note: string | null
          slot: number
          threshold: number | null
          title: string
        }
        Insert: {
          achieved_at?: string
          couple_day: string
          created_at?: string
          created_by?: string
          emoji?: string | null
          id?: string
          kind: string
          note?: string | null
          slot: number
          threshold?: number | null
          title: string
        }
        Update: {
          achieved_at?: string
          couple_day?: string
          created_at?: string
          created_by?: string
          emoji?: string | null
          id?: string
          kind?: string
          note?: string | null
          slot?: number
          threshold?: number | null
          title?: string
        }
        Relationships: []
      }
      tree_state: {
        Row: {
          created_at: string
          current_streak: number
          growth_points: number
          id: boolean
          last_streak_day: string | null
          last_watered_at: string | null
          last_watered_by: string | null
          longest_streak: number
          planted_at: string
          seed: number
          updated_at: string
          water_count: number
        }
        Insert: {
          created_at?: string
          current_streak?: number
          growth_points?: number
          id?: boolean
          last_streak_day?: string | null
          last_watered_at?: string | null
          last_watered_by?: string | null
          longest_streak?: number
          planted_at?: string
          seed: number
          updated_at?: string
          water_count?: number
        }
        Update: {
          created_at?: string
          current_streak?: number
          growth_points?: number
          id?: boolean
          last_streak_day?: string | null
          last_watered_at?: string | null
          last_watered_by?: string | null
          longest_streak?: number
          planted_at?: string
          seed?: number
          updated_at?: string
          water_count?: number
        }
        Relationships: []
      }
      tree_waterings: {
        Row: {
          couple_day: string
          created_at: string
          growth_added: number
          health_before: number | null
          id: string
          watered_at: string
          watered_by: string
        }
        Insert: {
          couple_day: string
          created_at?: string
          growth_added?: number
          health_before?: number | null
          id?: string
          watered_at?: string
          watered_by?: string
        }
        Update: {
          couple_day?: string
          created_at?: string
          growth_added?: number
          health_before?: number | null
          id?: string
          watered_at?: string
          watered_by?: string
        }
        Relationships: []
      }
      trip_items: {
        Row: {
          country: string | null
          created_at: string
          created_by: string
          day: string | null
          description: string | null
          id: string
          image_path: string | null
          kind: string
          lat: number | null
          link: string | null
          lng: number | null
          mode: string | null
          position: number
          status: string
          title: string
          trip_id: string
        }
        Insert: {
          country?: string | null
          created_at?: string
          created_by?: string
          day?: string | null
          description?: string | null
          id?: string
          image_path?: string | null
          kind?: string
          lat?: number | null
          link?: string | null
          lng?: number | null
          mode?: string | null
          position?: number
          status?: string
          title: string
          trip_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          created_by?: string
          day?: string | null
          description?: string | null
          id?: string
          image_path?: string | null
          kind?: string
          lat?: number | null
          link?: string | null
          lng?: number | null
          mode?: string | null
          position?: number
          status?: string
          title?: string
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_items_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_legs: {
        Row: {
          country: string | null
          created_at: string
          created_by: string
          depart_date: string | null
          from_label: string
          from_lat: number | null
          from_lng: number | null
          id: string
          mode: string
          note: string | null
          position: number
          to_label: string
          to_lat: number | null
          to_lng: number | null
          trip_id: string
        }
        Insert: {
          country?: string | null
          created_at?: string
          created_by?: string
          depart_date?: string | null
          from_label: string
          from_lat?: number | null
          from_lng?: number | null
          id?: string
          mode?: string
          note?: string | null
          position?: number
          to_label: string
          to_lat?: number | null
          to_lng?: number | null
          trip_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          created_by?: string
          depart_date?: string | null
          from_label?: string
          from_lat?: number | null
          from_lng?: number | null
          id?: string
          mode?: string
          note?: string | null
          position?: number
          to_label?: string
          to_lat?: number | null
          to_lng?: number | null
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_legs_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_photos: {
        Row: {
          caption: string | null
          country: string | null
          created_at: string
          created_by: string
          id: string
          image_path: string
          trip_id: string
        }
        Insert: {
          caption?: string | null
          country?: string | null
          created_at?: string
          created_by?: string
          id?: string
          image_path: string
          trip_id: string
        }
        Update: {
          caption?: string | null
          country?: string | null
          created_at?: string
          created_by?: string
          id?: string
          image_path?: string
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_photos_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_reviews: {
        Row: {
          category: string
          country: string | null
          created_at: string
          created_by: string
          id: string
          image_path: string | null
          lat: number | null
          link: string | null
          lng: number | null
          name: string
          notes: string | null
          stars: number | null
          trip_id: string
          updated_at: string
        }
        Insert: {
          category?: string
          country?: string | null
          created_at?: string
          created_by?: string
          id?: string
          image_path?: string | null
          lat?: number | null
          link?: string | null
          lng?: number | null
          name: string
          notes?: string | null
          stars?: number | null
          trip_id: string
          updated_at?: string
        }
        Update: {
          category?: string
          country?: string | null
          created_at?: string
          created_by?: string
          id?: string
          image_path?: string | null
          lat?: number | null
          link?: string | null
          lng?: number | null
          name?: string
          notes?: string | null
          stars?: number | null
          trip_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_reviews_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trips: {
        Row: {
          budget_amount: number | null
          budget_currency: string | null
          cover_path: string | null
          created_at: string
          created_by: string
          destination: string | null
          end_date: string | null
          id: string
          is_special: boolean
          name: string
          notes: string | null
          slug: string | null
          start_date: string | null
          updated_at: string
        }
        Insert: {
          budget_amount?: number | null
          budget_currency?: string | null
          cover_path?: string | null
          created_at?: string
          created_by?: string
          destination?: string | null
          end_date?: string | null
          id?: string
          is_special?: boolean
          name: string
          notes?: string | null
          slug?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          budget_amount?: number | null
          budget_currency?: string | null
          cover_path?: string | null
          created_at?: string
          created_by?: string
          destination?: string | null
          end_date?: string | null
          id?: string
          is_special?: boolean
          name?: string
          notes?: string | null
          slug?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      vpn_beats: {
        Row: {
          at: string
          clients: number | null
          load1: number | null
          mem_pct: number | null
          rx_bytes: number | null
          server_id: string
          tx_bytes: number | null
          uptime_s: number | null
        }
        Insert: {
          at?: string
          clients?: number | null
          load1?: number | null
          mem_pct?: number | null
          rx_bytes?: number | null
          server_id: string
          tx_bytes?: number | null
          uptime_s?: number | null
        }
        Update: {
          at?: string
          clients?: number | null
          load1?: number | null
          mem_pct?: number | null
          rx_bytes?: number | null
          server_id?: string
          tx_bytes?: number | null
          uptime_s?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vpn_beats_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "vpn_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      vpn_clients: {
        Row: {
          alt_url: string | null
          issued_at: string
          label: string
          revoked_at: string | null
          sub_url: string | null
          user_id: string
        }
        Insert: {
          alt_url?: string | null
          issued_at?: string
          label?: string
          revoked_at?: string | null
          sub_url?: string | null
          user_id: string
        }
        Update: {
          alt_url?: string | null
          issued_at?: string
          label?: string
          revoked_at?: string | null
          sub_url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      vpn_server_addresses: {
        Row: {
          ip: unknown
          server_id: string
          updated_at: string
        }
        Insert: {
          ip: unknown
          server_id: string
          updated_at?: string
        }
        Update: {
          ip?: unknown
          server_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "vpn_server_addresses_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: true
            referencedRelation: "vpn_servers"
            referencedColumns: ["id"]
          },
        ]
      }
      vpn_servers: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          id: string
          label: string
          protocols: string[]
          retired_at: string | null
          role: string
          sort: number
        }
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          label: string
          protocols?: string[]
          retired_at?: string | null
          role?: string
          sort?: number
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          label?: string
          protocols?: string[]
          retired_at?: string | null
          role?: string
          sort?: number
        }
        Relationships: []
      }
      wishlist_items: {
        Row: {
          added_by: string
          created_at: string
          currency: string | null
          description: string | null
          got: boolean
          id: string
          image_path: string | null
          link: string | null
          list_id: string
          position: number
          price: number | null
          priority: number
          title: string
          updated_at: string
          visible: boolean
        }
        Insert: {
          added_by?: string
          created_at?: string
          currency?: string | null
          description?: string | null
          got?: boolean
          id?: string
          image_path?: string | null
          link?: string | null
          list_id: string
          position?: number
          price?: number | null
          priority?: number
          title: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          added_by?: string
          created_at?: string
          currency?: string | null
          description?: string | null
          got?: boolean
          id?: string
          image_path?: string | null
          link?: string | null
          list_id?: string
          position?: number
          price?: number | null
          priority?: number
          title?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "wishlist_items_list_id_fkey"
            columns: ["list_id"]
            isOneToOne: false
            referencedRelation: "wishlists"
            referencedColumns: ["id"]
          },
        ]
      }
      wishlist_votes: {
        Row: {
          item_id: string
          user_id: string
          vote: number
          voted_at: string
        }
        Insert: {
          item_id: string
          user_id?: string
          vote: number
          voted_at?: string
        }
        Update: {
          item_id?: string
          user_id?: string
          vote?: number
          voted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlist_votes_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "wishlist_items"
            referencedColumns: ["id"]
          },
        ]
      }
      wishlists: {
        Row: {
          category: string | null
          created_at: string
          created_by: string
          description: string | null
          emoji: string | null
          id: string
          owner_user_id: string | null
          position: number
          title: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          emoji?: string | null
          id?: string
          owner_user_id?: string | null
          position?: number
          title: string
        }
        Update: {
          category?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          emoji?: string | null
          id?: string
          owner_user_id?: string | null
          position?: number
          title?: string
        }
        Relationships: []
      }
      work_blocks: {
        Row: {
          created_at: string
          day: string
          end_min: number
          id: string
          note: string | null
          start_min: number
          title: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          day: string
          end_min: number
          id?: string
          note?: string | null
          start_min: number
          title?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string
          day?: string
          end_min?: number
          id?: string
          note?: string | null
          start_min?: number
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      know_me_revealed: {
        Row: {
          day_id: string | null
          guess_choice: string | null
          id: string | null
          own_choice: string | null
          reaction_path: string | null
          submitted_at: string | null
          user_id: string | null
        }
        Insert: {
          day_id?: string | null
          guess_choice?: string | null
          id?: string | null
          own_choice?: string | null
          reaction_path?: string | null
          submitted_at?: string | null
          user_id?: string | null
        }
        Update: {
          day_id?: string | null
          guess_choice?: string | null
          id?: string | null
          own_choice?: string | null
          reaction_path?: string | null
          submitted_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "know_me_answers_day_id_fkey"
            columns: ["day_id"]
            isOneToOne: false
            referencedRelation: "know_me_days"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      album_photo_counts: {
        Args: never
        Returns: {
          book_id: string
          photos: number
        }[]
      }
      can_upload_flowers: { Args: never; Returns: boolean }
      habit_day_open: { Args: { d: string; u: string }; Returns: boolean }
      is_admin: { Args: never; Returns: boolean }
      is_member: { Args: never; Returns: boolean }
      know_me_ensure_today: {
        Args: never
        Returns: {
          couple_day: string
          created_at: string
          id: string
          question_id: string
          slot: number
        }[]
        SetofOptions: {
          from: "*"
          to: "know_me_days"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      know_me_reveal: {
        Args: { p_day_id: string }
        Returns: {
          guess_choice: string
          is_self: boolean
          own_choice: string
          reaction_path: string
          user_id: string
        }[]
      }
      know_me_submit: {
        Args: { p_guess: string; p_own: string }
        Returns: undefined
      }
      know_me_submit_day: {
        Args: { p_day_id: string; p_guess: string; p_own: string }
        Returns: undefined
      }
      money_day_paused: {
        Args: { p_day: string; p_user: string }
        Returns: boolean
      }
      money_day_want: {
        Args: {
          p_bet: number
          p_day: string
          p_gift: number
          p_hard: boolean
          p_user: string
        }
        Returns: {
          amount_cents: number
          direction: string
          habit_id: string
          reason: string
        }[]
      }
      money_habits: {
        Args: { p_day: string; p_user: string }
        Returns: {
          habit_id: string
          held: boolean
        }[]
      }
      money_pots: { Args: { p_user: string }; Returns: Json }
      money_pots_periods: {
        Args: { p_day?: string; p_user: string }
        Returns: Json
      }
      money_reconcile_day: {
        Args: { p_day: string; p_user: string }
        Returns: number
      }
      money_settle_day: {
        Args: { p_day: string; p_user: string }
        Returns: boolean
      }
      money_settle_quietly: {
        Args: { p_from: string; p_to: string; p_user: string }
        Returns: undefined
      }
      money_settle_range: {
        Args: { p_from: string; p_to: string; p_user: string }
        Returns: number
      }
      money_unpay_bet: { Args: { p_bet: string }; Returns: number }
      money_windows: {
        Args: { p_day: string; p_user: string }
        Returns: {
          bet_from: string
          bet_to: string
          gift_from: string
          gift_to: string
        }[]
      }
      partner_id: { Args: never; Returns: string }
      polaroid_day_open: { Args: { d: string }; Returns: boolean }
      safe_tz: { Args: { tz: string }; Returns: string }
      seed_her_habits: { Args: { p_user: string }; Returns: number }
      set_block_vocab: {
        Args: { p_block: string; p_vocab: string[] }
        Returns: undefined
      }
      streak_days: { Args: never; Returns: number }
      sync_member_zones: { Args: never; Returns: undefined }
      tick_habits: { Args: never; Returns: undefined }
      tick_polaroid_reminders: { Args: never; Returns: undefined }
      together_on: { Args: { d: string }; Returns: boolean }
      vpn_status: {
        Args: never
        Returns: {
          alive: boolean
          city: string
          clients: number
          country: string
          id: string
          label: string
          last_beat: string
          load1: number
          mem_pct: number
          protocols: string[]
          role: string
          sort: number
          uptime_24h: number
          uptime_7d: number
        }[]
      }
      water_tree: {
        Args: never
        Returns: {
          created_at: string
          current_streak: number
          growth_points: number
          id: boolean
          last_streak_day: string | null
          last_watered_at: string | null
          last_watered_by: string | null
          longest_streak: number
          planted_at: string
          seed: number
          updated_at: string
          water_count: number
        }
        SetofOptions: {
          from: "*"
          to: "tree_state"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const

