# AI Wellness Coach - Database Implementation Guide

## Overview
The application uses Supabase (PostgreSQL) to persist user profiles and chat conversations, enabling session continuity and data persistence across page refreshes.

## Database Schema

### 1. wellness_profiles Table
Stores user onboarding information collected during the initial setup.

**Columns:**
- `id` (UUID, Primary Key) - Unique profile identifier
- `age` (INTEGER) - User's age
- `gender` (TEXT) - User's gender
- `height` (NUMERIC) - User's height in cm
- `weight` (NUMERIC) - User's weight in kg
- `fitness_goal` (TEXT) - User's fitness objective (weight loss, muscle gain, etc.)
- `diet_preference` (TEXT) - User's dietary preference (balanced, vegetarian, etc.)
- `activity_level` (TEXT) - User's current activity level (sedentary, moderate, active)
- `created_at` (TIMESTAMPTZ) - Profile creation timestamp
- `updated_at` (TIMESTAMPTZ) - Last update timestamp (auto-updated via trigger)

**Indexes:**
- Primary key on `id`

### 2. wellness_messages Table
Stores all chat messages between the user and AI coach.

**Columns:**
- `id` (UUID, Primary Key) - Unique message identifier
- `profile_id` (UUID, Foreign Key) - References wellness_profiles(id)
- `role` (TEXT) - Message sender: 'user' or 'assistant'
- `content` (TEXT) - Message content
- `created_at` (TIMESTAMPTZ) - Message timestamp

**Indexes:**
- Primary key on `id`
- Index on `profile_id` for faster queries
- Index on `created_at` for chronological ordering

**Constraints:**
- Foreign key: `profile_id` → `wellness_profiles(id)` with CASCADE delete
- Check constraint: `role` must be 'user' or 'assistant'

## Security Policies (RLS)

### Public Access
Since the application doesn't require authentication, all tables have public access policies:

**wellness_profiles:**
- ✅ SELECT - Anyone can read profiles
- ✅ INSERT - Anyone can create profiles
- ✅ UPDATE - Anyone can update profiles

**wellness_messages:**
- ✅ SELECT - Anyone can read messages
- ✅ INSERT - Anyone can create messages

### Future Enhancement
For production deployment with user authentication, update policies to:
```sql
-- Example: Restrict to authenticated users
CREATE POLICY "Users can only access their own profile"
  ON wellness_profiles FOR ALL
  USING (auth.uid() = id);
```

## API Functions

### Profile Operations

#### createProfile(profile: UserProfile)
Creates a new user profile in the database.

**Parameters:**
- `profile` - UserProfile object with onboarding data

**Returns:**
- `{ id: string }` - Profile ID on success
- `null` - On failure

**Usage:**
```typescript
const result = await createProfile({
  age: 25,
  gender: 'Female',
  height: 165,
  weight: 60,
  fitnessGoal: 'Weight Loss',
  dietPreference: 'Balanced',
  activityLevel: 'Moderate'
});
```

#### getProfile(profileId: string)
Retrieves a user profile by ID.

**Parameters:**
- `profileId` - UUID of the profile

**Returns:**
- `UserProfile` object on success
- `null` if not found

#### updateProfile(profileId: string, profile: UserProfile)
Updates an existing profile.

**Parameters:**
- `profileId` - UUID of the profile
- `profile` - Updated UserProfile data

**Returns:**
- `true` on success
- `false` on failure

### Message Operations

#### saveMessage(profileId: string, role: 'user' | 'assistant', content: string)
Saves a chat message to the database.

**Parameters:**
- `profileId` - UUID of the profile
- `role` - Message sender ('user' or 'assistant')
- `content` - Message text

**Returns:**
- `true` on success
- `false` on failure

**Usage:**
```typescript
await saveMessage(profileId, 'user', 'What should I eat for breakfast?');
await saveMessage(profileId, 'assistant', 'Here are some healthy breakfast options...');
```

#### getMessages(profileId: string)
Retrieves all messages for a profile, ordered chronologically.

**Parameters:**
- `profileId` - UUID of the profile

**Returns:**
- `Message[]` - Array of messages
- `[]` - Empty array on error

#### clearMessages(profileId: string)
Deletes all messages for a profile (conversation reset).

**Parameters:**
- `profileId` - UUID of the profile

**Returns:**
- `true` on success
- `false` on failure

## Session Management

### Profile ID Storage
The application uses localStorage to maintain session continuity:

**Key:** `wellness_profile_id`
**Value:** UUID of the user's profile

### Flow:

1. **First Visit:**
   - User completes onboarding
   - Profile created in database
   - Profile ID stored in localStorage
   - Welcome message saved to database

2. **Returning Visit:**
   - App checks localStorage for profile ID
   - If found, loads profile and chat history from database
   - User continues where they left off

3. **Conversation Reset:**
   - User clicks "Reset Chat" button
   - All messages deleted from database
   - Chat interface cleared
   - Profile remains intact

## Data Flow

### Onboarding Flow
```
User Input → OnboardingFlow Component
           → handleOnboardingComplete()
           → createProfile() API call
           → Database INSERT
           → Store profile ID in localStorage
           → Save welcome message
           → Display chat interface
```

### Chat Flow
```
User Message → sendMessage()
            → Save to state
            → saveMessage() API call (user)
            → Database INSERT
            → Stream AI response
            → Save to state
            → saveMessage() API call (assistant)
            → Database INSERT
```

### Load Flow
```
App Mount → Check localStorage
         → getProfile() API call
         → getMessages() API call
         → Populate state
         → Display chat interface
```

## Error Handling

All database operations include error handling:

- **Network Errors:** Logged to console, user notified via toast
- **Database Errors:** Logged to console, graceful fallback
- **Missing Data:** Returns null/empty array, app continues functioning

## Performance Considerations

### Indexes
- Messages indexed by `profile_id` for fast retrieval
- Messages indexed by `created_at` for chronological ordering

### Query Optimization
- Use `.maybeSingle()` instead of `.single()` to avoid errors
- Always use `.order()` with `.limit()` for consistent results
- Return empty arrays instead of null for collections

### Data Volume
- No automatic message cleanup (consider implementing in future)
- Each profile can have unlimited messages
- Consider pagination for profiles with 1000+ messages

## Migration History

### Migration: create_wellness_tables
**Created:** 2025-12-23
**Changes:**
- Created wellness_profiles table
- Created wellness_messages table
- Added indexes for performance
- Enabled RLS with public access policies
- Added updated_at trigger for wellness_profiles

## Future Enhancements

1. **User Authentication**
   - Integrate Supabase Auth
   - Update RLS policies for user-specific access
   - Link profiles to auth.users

2. **Message Pagination**
   - Implement cursor-based pagination
   - Load messages in chunks (e.g., 50 at a time)
   - Infinite scroll in chat interface

3. **Profile Analytics**
   - Track user engagement metrics
   - Store goal progress data
   - Generate wellness insights

4. **Export Functionality**
   - Allow users to export chat history
   - Generate PDF reports
   - Email conversation summaries

5. **Message Search**
   - Full-text search on message content
   - Filter by date range
   - Tag important messages

## Troubleshooting

### Profile Not Loading
1. Check browser console for errors
2. Verify localStorage has `wellness_profile_id`
3. Check Supabase connection in Network tab
4. Verify RLS policies are enabled

### Messages Not Saving
1. Check profile ID is valid
2. Verify Supabase connection
3. Check console for API errors
4. Ensure RLS policies allow INSERT

### Conversation Reset Not Working
1. Verify profile ID exists
2. Check database connection
3. Ensure RLS policies allow DELETE
4. Check console for errors

## Database Maintenance

### Backup
Supabase automatically backs up the database. For manual backups:
```sql
-- Export profiles
COPY wellness_profiles TO '/tmp/profiles.csv' CSV HEADER;

-- Export messages
COPY wellness_messages TO '/tmp/messages.csv' CSV HEADER;
```

### Cleanup Old Data (if needed)
```sql
-- Delete messages older than 90 days
DELETE FROM wellness_messages 
WHERE created_at < NOW() - INTERVAL '90 days';

-- Delete inactive profiles (no messages in 180 days)
DELETE FROM wellness_profiles 
WHERE id NOT IN (
  SELECT DISTINCT profile_id 
  FROM wellness_messages 
  WHERE created_at > NOW() - INTERVAL '180 days'
);
```
