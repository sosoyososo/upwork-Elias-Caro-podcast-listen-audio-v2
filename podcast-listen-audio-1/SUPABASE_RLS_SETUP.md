# Supabase RLS (Row Level Security) Setup

This document explains the Row Level Security policies that have been configured for the podcast platform.

## Database Policies (podcasts table)

### SELECT Policy - "Anyone can view podcasts"
- **Who**: Public (everyone)
- **Action**: Read/view podcasts
- **Rule**: All podcasts are visible to everyone

### INSERT Policy - "Authenticated users can insert podcasts"
- **Who**: Authenticated users only
- **Action**: Create new podcasts
- **Rule**: Users can only insert podcasts where the `user_id` matches their own auth ID

### UPDATE Policy - "Users can update own podcasts"
- **Who**: Authenticated users only
- **Action**: Update existing podcasts
- **Rule**: Users can only update podcasts they created (where `user_id` matches their auth ID)

### DELETE Policy - "Users can delete own podcasts"
- **Who**: Authenticated users only
- **Action**: Delete podcasts
- **Rule**: Users can only delete podcasts they created (where `user_id` matches their auth ID)

## Storage Policies

### podcast-audio bucket
- **INSERT**: Authenticated users can upload audio files
- **SELECT**: Anyone can read/download audio files (public access)
- **DELETE**: Users can delete their own audio files

### podcast-covers bucket
- **INSERT**: Authenticated users can upload cover images
- **SELECT**: Anyone can read/download cover images (public access)
- **DELETE**: Users can delete their own cover images

## Important Notes

1. **Authentication Required**: Users must be logged in to upload podcasts
2. **Ownership**: Users can only modify/delete their own content
3. **Public Access**: All podcasts and media files are publicly viewable
4. **Security**: RLS ensures users cannot tamper with other users' content

## Troubleshooting

If you get "row violates row-level security policy" error:
1. Make sure you're logged in (authenticated)
2. Verify the `user_id` field is being set correctly
3. Check that RLS policies are enabled on the table
4. Ensure storage buckets have the correct policies applied
