# Ouidah Reads

A simple app for a small community library. Members can see the books and borrow one that is available. The librarian can see who has each book in the Django admin (Loans list).

Built with Django (function views and JsonResponse) and React (Vite).

## 1. How to run

Backend (Terminal 1):

```
cd backend
python3 -m venv venv
source venv/bin/activate
pip install django django-cors-headers
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Frontend (Terminal 2):

```
cd frontend
npm install
npm run dev
```

- Backend: http://localhost:8000
- Frontend: http://localhost:5173
- Admin: http://localhost:8000/admin (add books and members here, and see Loans)
- Books API: http://localhost:8000/api/books/
- Borrow API: POST http://localhost:8000/api/borrow/ with `{"member_id": 1, "book_id": 1}`

Run the test (backend, venv on):

```
python manage.py test
```

Note: member 1 must exist in the admin, because the React page uses `MEMBER_ID = 1`.

## 2. Video

https://www.loom.com/share/71bc7e3cec4d4d0d9395c55c45636268

## 3. AI prompts I used

- "I am building a small Django + React app for a library. Models: Book (title, author, available default True), Member (name, email), Loan (member, book, borrowed_at auto). Write models.py and admin.py. Plain Django only, no extras."
- "Write a function view book_list that returns all books as JsonResponse({"books": [...]}) and its path in urls.py."
- "Write a function view borrow_book with @csrf_exempt. POST only (405). Read member_id and book_id from the JSON body. 404 if member or book is missing. 400 'This book is already on loan' if available is False. Otherwise create a Loan, set available to False, and reply 201 'Borrowed'. No Django REST Framework."
- "Write a React page that loads books with fetch, shows loading and error messages, shows Available or On loan, and a Borrow button only on available books. Use MEMBER_ID = 1. After borrowing, show Django's message and reload the books."
- "Write one Django test: borrowing a book that is already on loan returns 400 and the message 'This book is already on loan'."
- "Improve the look of the page with CSS only. Do not add new features."

## 4. What AI got wrong and what I changed

- The borrow view crashed with a 500 error when the request body was empty or not valid JSON. I added a try/except so it now replies 400 "Invalid JSON".
- I wanted a way to return a book, but the client did not ask for it. I did not build it and listed it as an open question.

## 5. Borrow replies

| Case | Status | Message |
| --- | --- | --- |
| Not a POST request | 405 | POST only |
| Member or book not found | 404 | Member or book not found |
| Book already on loan | 400 | This book is already on loan |
| Success | 201 | Borrowed |

## 6. Open questions

- Should members be able to return a book from the app? The client did not ask for it, so it is not built. For now the librarian can mark a book available again in the admin.
- How should a member be identified? The app uses a fixed `MEMBER_ID = 1`, as in class. Login was not asked for, so it is not built.
