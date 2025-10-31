// Service prices
const prices = {
    carpet: 250,
    basket: 300,
    duvet4x6: 300,
    duvet5x6: 350,
    jacket: 40
};

// Service display names
const serviceNames = {
    carpet: 'Fluffy Carpet',
    basket: 'Full Basket',
    duvet4x6: 'Duvet 4x6',
    duvet5x6: 'Duvet 5x6',
    jacket: 'Jacket'
};

// WhatsApp phone number (replace with actual business number)
const whatsappNumber = '254798684593';

// Function to increment quantity
function incrementQuantity(item) {
    const input = document.getElementById(`${item}-quantity`);
    input.value = parseInt(input.value) + 1;
    updateTotal();
}

// Function to decrement quantity
function decrementQuantity(item) {
    const input = document.getElementById(`${item}-quantity`);
    const newValue = parseInt(input.value) - 1;
    input.value = newValue < 0 ? 0 : newValue;
    updateTotal();
}

// Function to validate quantity input
function validateQuantity(input) {
    const value = parseInt(input.value);
    input.value = value < 0 ? 0 : value;
    updateTotal();
}

// Function to update total amount
function updateTotal() {
    let total = 0;
    Object.keys(prices).forEach(item => {
        const quantity = parseInt(document.getElementById(`${item}-quantity`).value);
        total += prices[item] * quantity;
    });
    document.getElementById('total-amount').textContent = total;
}

// Function to scroll to services section
function scrollToServices() {
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

// Function to generate WhatsApp message and redirect
function sendToWhatsApp() {
    let message = '*New Laundry Order*\n\n';
    let hasItems = false;

    // Add selected items to message
    Object.keys(prices).forEach(item => {
        const quantity = parseInt(document.getElementById(`${item}-quantity`).value);
        if (quantity > 0) {
            message += `${serviceNames[item]}: ${quantity}\n`;
            hasItems = true;
        }
    });

    // Only proceed if items are selected
    if (!hasItems) {
        alert('Please select at least one item before proceeding.');
        return;
    }

    // Add total amount
    const total = document.getElementById('total-amount').textContent;
    message += `\n*Total Amount: Ksh ${total}*\n\n`;
    
    // Read customer-provided name and address (if any)
    const customerName = document.getElementById('customer-name') ? document.getElementById('customer-name').value.trim() : '';
    const customerAddress = document.getElementById('customer-address') ? document.getElementById('customer-address').value.trim() : '';

    if (customerName || customerAddress) {
        message += `Name: ${customerName}\nAddress: ${customerAddress}`;
    } else {
        // Fallback prompt if user didn't fill the fields
        message += 'Please add your Name and Pick-up Address below:\nName:\nAddress:';
    }

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Generate WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
}