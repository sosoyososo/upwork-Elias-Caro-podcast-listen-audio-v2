# Supabase Setup Instructions

## Required Setup Steps

### 1. Create Storage Buckets

In your Supabase dashboard, go to **Storage** and create two public buckets:

1. **podcast-audio**
   - Click "New Bucket"
   - Name: `podcast-audio`
   - Public bucket: ✓ YES (checked)
   - Click "Create bucket"

2. **podcast-covers**
   - Click "New Bucket"
   - Name: `podcast-covers`
   - Public bucket: ✓ YES (checked)
   - Click "Create bucket"

### 2. Set Storage Policies

For each bucket, add these policies:

#### For INSERT (Upload):
```sql
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'podcast-audio' OR bucket_id = 'podcast-covers');
```

#### For SELECT (Read):
```sql
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'podcast-audio' OR bucket_id = 'podcast-covers');
```

### 3. Verify Database Table

Make sure the `podcasts` table exists with these columns:
- id (uuid, primary key)
- title (text)
- description (text)
- category (text)
- audio_url (text)
- cover_art (text)
- duration (integer)
- user_id (uuid, references auth.users)
- plays (integer, default 0)
- created_at (timestamp)

### 4. Test Upload

1. Go to `/admin` route
2. Log in or sign up
3. Fill in podcast details
4. Upload audio and cover files
5. Click "Upload Podcast"

If you see errors, check the browser console for details.
