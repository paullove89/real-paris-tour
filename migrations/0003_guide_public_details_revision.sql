-- Staff approval must be tied to the precise public content they reviewed.
ALTER TABLE guide_directory_profiles
ADD COLUMN public_details_revision INTEGER NOT NULL DEFAULT 1 CHECK (public_details_revision >= 1);
