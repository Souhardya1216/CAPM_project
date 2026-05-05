const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    const { Books, Orders } = this.entities;

    this.on('orderSubmit', async (req) => {
        const { bookID, quantity } = req.data;

        if (quantity <= 0) return req.error(400, 'Quantity must be greater than 0');

        // Check stock
        const book = await SELECT.one.from(Books).where({ ID: bookID });
        if (!book) return req.error(404, `Book with ID ${bookID} not found`);

        if (book.stock < quantity) {
            return req.error(409, `Insufficient stock for book ID ${bookID}. Available: ${book.stock}`);
        }

        // Reduce stock
        await UPDATE(Books).set({ stock: book.stock - quantity }).where({ ID: bookID });

        // Create order record
        await INSERT.into(Orders).entries({ book_ID: bookID, quantity: quantity });

        return { message: `Order for ${quantity} copies of book ID ${bookID} submitted successfully.` };
    });

    this.on('addStock', async (req) => {
        const { bookID, amount } = req.data;
        await UPDATE(Books).set({ stock: { '+=': amount } }).where({ ID: bookID });
        return { message: `Added ${amount} to stock for book ID ${bookID}.` };
    });

    this.on('removeStock', async (req) => {
        const { bookID, amount } = req.data;
        const book = await SELECT.one.from(Books).where({ ID: bookID });
        if (!book || book.stock < amount) return req.error(409, 'Insufficient stock');
        await UPDATE(Books).set({ stock: { '-=': amount } }).where({ ID: bookID });
        return { message: `Removed ${amount} from stock for book ID ${bookID}.` };
    });
});
