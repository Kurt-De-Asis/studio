# **App Name**: Zerefill

## Core Features:

- User Authentication and Roles: Firebase Authentication to handle user registration, login, and role-based access (customer, staff, admin).
- Digital Wallet Management: Manage user's digital wallet balance. Cash-in via kiosk updates the Firebase wallet balance. Support recording GCash, Maya, and Bank Transfers.
- Refill Workflow via QR/RFID: Process refill transactions by identifying users via app-generated QR code or RFID/QR-tagged Zerefilogy bottle. Select product category, brand, and volume; auto-calculate price; deduct payment; and log the transaction in real-time.
- Real-time Inventory Tracking: Track product stock per machine, deduct stock after every refill, and provide low-stock alerts to admins.
- Transaction Logging and Reporting: Log refill transactions in real-time, store transaction records securely, and generate sales analytics (daily, monthly) for the admin dashboard.
- Sustainability Metrics Tracking: Calculate and display sustainability metrics like total mL refilled and estimated plastic waste reduced. These stats should also be accessible in aggregate to staff and admin users.
- Smart Promo Suggestions: Recommend specific promos or suggest combining a new refill with an existing product to drive sales or help clear a surplus of an ingredient. Use LLM to provide the logic of which promos to combine, given that all relevant data for that decision is available to it as a tool.

## Style Guidelines:

- Primary color: '#90EE90' (LightGreen), reflecting the brand's association with sustainability and the environment.
- Background color: '#F0FFF0' (Honeydew), provides a soft, clean backdrop, emphasizing the app's eco-friendly focus with its desaturated tone.
- Accent color: '#3CB371' (MediumSeaGreen), to highlight key interactive elements, suggesting natural, lively action
- Font Pairing: Use 'Belleza' (sans-serif) for headlines and 'Alegreya' (serif) for body text. 'Belleza' evokes associations with fashion, art, and design, and is thus great for shorter pieces of text. But if the user needs to read lengthier paragraphs, 'Alegreya' will be optimal. 
- Use minimalist, line-based icons that represent sustainability, refills, and product categories.
- Maintain a clean and intuitive layout that emphasizes user-friendly navigation.
- Subtle animations to provide feedback during refill transactions and display updated metrics.