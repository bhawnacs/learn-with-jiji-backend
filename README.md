# Learn with Jiji – Backend Service

This project is a backend service for **Learn with Jiji**, an AI-driven learning companion by VeidaLabs.  
It handles user queries, fetches relevant learning resources, and returns structured responses consumable by frontend applications.

---

## Tech Stack
- Node.js
- Express.js
- Supabase (Database, Auth, Storage)

---

## Features
- Accepts user learning queries
- Fetches relevant resources (PPT & Video)
- Returns structured responses
- Uses Supabase Storage for learning assets
- Implements Row Level Security (RLS)

---

## API Endpoint

### POST /ask-jiji

**Request Body**
```json
{
  "question": "RAG"
}
##RESPONSE
{
  "answer": "Here is a simple explanation of RAG.",
  "resources": {
    "ppt": "PPT_URL",
    "video": "VIDEO_URL"
  }
}
##Supabase & Security
Supabase is used for database and storage
Row Level Security (RLS) is enabled on tables
Public read access is allowed for learning resources
No secrets are hardcoded in the repository

##Future Improvement
With more time, real AI-based semantic search and personalized recommendations would be implemented instead of mocked responses.
