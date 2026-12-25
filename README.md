# 🛒 CartShare

CartShare is a collaborative shopping cart application that allows multiple users to create or join a shared shopping room, add products, manage quantities, and generate a printable receipt.

## ✨ Features

- Create a shopping room with a unique room code.
- Join an existing room using its room code.
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- Automatically calculate the total price.
- Track shopping activity.
- Synchronize cart updates across browser tabs.
- Generate and print a shopping receipt.
- Responsive design for different screen sizes.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap
- LocalStorage API

## 📁 Project Structure

```text
CartShare/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   └── dashboard.js
│
├── assets/
│   └── images/
│
└── README.md
```

## 🚀 How to Run

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` using Live Server.
4. Enter your username.
5. Create a new room or join an existing room.
6. Start shopping!

## 🔄 Data Synchronization

CartShare uses LocalStorage and the browser's storage event to synchronize updates across tabs in the same browser profile and origin.

This version does not provide synchronization across different devices or browser profiles.

## 🖨️ Receipt Generation

Users can generate a printable receipt containing:

- Room code
- Participants
- Product names
- Quantities
- Prices
- Subtotal and total amount

## 👩‍💻 Project

**Project Name:** CartShare
**Category:** Collaborative Shopping Application
**Developer \:Shreya Kesharvani**
