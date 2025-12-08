# TruEstate – Retail Sales Management System

## 1. Overview
This project is a full-stack Retail Sales Management System built as part of the TruEstate SDE Intern assignment. It supports advanced search, filtering, sorting, and pagination over structured retail sales data.

## 2. Tech Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express
- Data Handling: CSV-based dataset
- Version Control: Git & GitHub

## 3. Search Implementation Summary
Full-text, case-insensitive search is implemented on:
- Customer Name
- Phone Number  
Search works together with filters, sorting, and pagination.

## 4. Filter Implementation Summary
Multi-select and range-based filters:
- Customer Region
- Gender
- Age Range
- Product Category
- Tags
- Payment Method
- Date Range  
All filters work independently and in combination.

## 5. Sorting Implementation Summary
Sorting is supported on:
- Date (Newest First)
- Quantity
- Customer Name (A–Z)  
Sorting preserves active search and filters.

## 6. Pagination Implementation Summary
- Page size: 10 records per page
- Next / Previous navigation
- State preserved across search, filter, and sort

## 7. Setup Instructions

### Backend
1. Navigate to `backend`
2. Run `npm install`
3. Place the dataset CSV inside `backend/src/data`
4. Run `npm run dev`

### Frontend
1. Navigate to `frontend`
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:5173` in browser

## Dataset Note
The dataset is not included in this repository due to GitHub file size limits.
It can be downloaded from the official TruEstate assignment link:

https://drive.google.com/file/d/1tzbyuxBmrBwMSXbL22r33FUMtO0V_lxb/view

### Live Demo Note

The full dataset (223 MB) is not included in the deployed backend due to GitHub and free hosting file size limitations.  
Because of this, the live application may display "Failed to load sales data" on the deployed URL:

- Live frontend (Vercel): https://truestate-retail-sales-app.vercel.app/

To view the complete functionality with real data (search, filters, sorting, pagination), please run the project locally by:

1. Downloading the dataset from the official TruEstate assignment link.
2. Placing the file inside:

   backend/src/data/

3. Starting the backend and frontend as described above.


