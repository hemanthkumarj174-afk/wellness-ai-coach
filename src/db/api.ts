import { supabase } from './supabase';
import type { UserProfile, Message } from '@/types';

// Profile Operations
export async function createProfile(profile: UserProfile): Promise<{ id: string } | null> {
  try {
    const { data, error } = await supabase
      .from('wellness_profiles')
      .insert([
        {
          age: profile.age,
          gender: profile.gender,
          height: profile.height,
          weight: profile.weight,
          fitness_goal: profile.fitnessGoal,
          diet_preference: profile.dietPreference,
          activity_level: profile.activityLevel,
        },
      ])
      .select('id')
      .maybeSingle();

    if (error) {
      console.error('Error creating profile:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error creating profile:', error);
    return null;
  }
}

export async function getProfile(profileId: string): Promise<UserProfile | null> {
  try {
    const { data, error } = await supabase
      .from('wellness_profiles')
      .select('*')
      .eq('id', profileId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }

    if (!data) return null;

    return {
      age: data.age,
      gender: data.gender,
      height: data.height,
      weight: data.weight,
      fitnessGoal: data.fitness_goal,
      dietPreference: data.diet_preference,
      activityLevel: data.activity_level,
    };
  } catch (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
}

export async function updateProfile(
  profileId: string,
  profile: UserProfile
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('wellness_profiles')
      .update({
        age: profile.age,
        gender: profile.gender,
        height: profile.height,
        weight: profile.weight,
        fitness_goal: profile.fitnessGoal,
        diet_preference: profile.dietPreference,
        activity_level: profile.activityLevel,
      })
      .eq('id', profileId);

    if (error) {
      console.error('Error updating profile:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error updating profile:', error);
    return false;
  }
}

// Message Operations
export async function saveMessage(
  profileId: string,
  role: 'user' | 'assistant',
  content: string
): Promise<boolean> {
  try {
    const { error } = await supabase.from('wellness_messages').insert([
      {
        profile_id: profileId,
        role,
        content,
      },
    ]);

    if (error) {
      console.error('Error saving message:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error saving message:', error);
    return false;
  }
}

export async function getMessages(profileId: string): Promise<Message[]> {
  try {
    const { data, error } = await supabase
      .from('wellness_messages')
      .select('role, content, created_at')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching messages:', error);
      return [];
    }

    return Array.isArray(data)
      ? data.map((msg) => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
        }))
      : [];
  } catch (error) {
    console.error('Error fetching messages:', error);
    return [];
  }
}

export async function clearMessages(profileId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('wellness_messages')
      .delete()
      .eq('profile_id', profileId);

    if (error) {
      console.error('Error clearing messages:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error clearing messages:', error);
    return false;
  }
}
