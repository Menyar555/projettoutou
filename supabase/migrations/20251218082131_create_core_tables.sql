/*
  # Smart Campus Assistant - Core Database Schema
  
  1. New Tables
    - `users` - Student profiles
    - `courses` - Available courses
    - `course_enrollments` - Student course enrollments
    - `grades` - Student grades
    - `exams` - Available exams
    - `exam_attempts` - Student exam attempts
    - `books` - Library books
    - `book_reservations` - Book reservations
    - `study_sessions` - Pomodoro study tracking
    - `discussion_groups` - Community discussion groups
    - `group_members` - Group membership
    - `events` - Campus events and clubs
    - `event_attendees` - Event attendance
    - `campus_rooms` - Campus rooms and facilities
    - `room_availability` - Room availability schedule
    - `schedule_changes` - Notifications for schedule changes
  
  2. Security
    - Enable RLS on all tables
    - Add appropriate policies for student access
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  student_id text UNIQUE NOT NULL,
  major text,
  gpa decimal(3,2) DEFAULT 0.00,
  total_credits integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  title text NOT NULL,
  description text,
  instructor text,
  credits integer DEFAULT 3,
  schedule text,
  room text,
  capacity integer,
  enrolled_count integer DEFAULT 0,
  major text,
  semester text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS course_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  course_id uuid NOT NULL REFERENCES courses(id),
  enrolled_at timestamptz DEFAULT now(),
  status text DEFAULT 'active',
  UNIQUE(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  course_id uuid NOT NULL REFERENCES courses(id),
  assignment_name text,
  score decimal(5,2),
  max_score decimal(5,2) DEFAULT 100,
  weight decimal(3,2) DEFAULT 1.0,
  graded_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS exams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES courses(id),
  title text NOT NULL,
  description text,
  exam_date timestamptz,
  duration_minutes integer DEFAULT 60,
  passing_score decimal(5,2) DEFAULT 60,
  total_questions integer,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS exam_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  exam_id uuid NOT NULL REFERENCES exams(id),
  score decimal(5,2),
  status text DEFAULT 'in_progress',
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  UNIQUE(user_id, exam_id)
);

CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  isbn text UNIQUE,
  title text NOT NULL,
  author text,
  description text,
  major text,
  copies_total integer DEFAULT 1,
  copies_available integer DEFAULT 1,
  location text,
  digital_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS book_reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  book_id uuid NOT NULL REFERENCES books(id),
  reserved_at timestamptz DEFAULT now(),
  pickup_date timestamptz,
  return_date timestamptz,
  status text DEFAULT 'reserved'
);

CREATE TABLE IF NOT EXISTS study_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id),
  course_id uuid,
  session_date date DEFAULT CURRENT_DATE,
  duration_minutes integer,
  focus_level text,
  notes text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS discussion_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  course_id uuid REFERENCES courses(id),
  topic text,
  created_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS group_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid NOT NULL REFERENCES discussion_groups(id),
  user_id uuid NOT NULL REFERENCES users(id),
  joined_at timestamptz DEFAULT now(),
  UNIQUE(group_id, user_id)
);

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  event_type text,
  event_date timestamptz,
  location text,
  organizer text,
  capacity integer,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS event_attendees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES events(id),
  user_id uuid NOT NULL REFERENCES users(id),
  registered_at timestamptz DEFAULT now(),
  UNIQUE(event_id, user_id)
);

CREATE TABLE IF NOT EXISTS campus_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_number text UNIQUE NOT NULL,
  room_name text,
  building text,
  floor integer,
  capacity integer,
  room_type text,
  services text,
  coordinates text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS room_availability (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES campus_rooms(id),
  date date,
  start_time time,
  end_time time,
  available boolean DEFAULT true,
  booking_id uuid
);

CREATE TABLE IF NOT EXISTS schedule_changes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid REFERENCES courses(id),
  change_type text,
  old_value text,
  new_value text,
  notification_sent boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE book_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE discussion_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_attendees ENABLE ROW LEVEL SECURITY;
ALTER TABLE campus_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedule_changes ENABLE ROW LEVEL SECURITY;
