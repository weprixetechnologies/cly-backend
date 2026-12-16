const invoiceService = require('../services/invoiceService');

// Generate invoice HTML
const generateInvoice = async (req, res) => {
    try {
        const { orderID } = req.params;

        if (!orderID) {
            return res.status(400).json({
                success: false,
                message: 'Order ID is required'
            });
        }

        const invoiceHTML = await invoiceService.generateInvoiceHTML(orderID);

        res.status(200).json({
            success: true,
            data: {
                html: invoiceHTML,
                orderID: orderID
            }
        });
    } catch (error) {
        console.error('[InvoiceController] Error generating invoice:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to generate invoice',
            error: error.message
        });
    }
};

// Generate and download invoice as PDF
const downloadInvoice = async (req, res) => {
    try {
        const { orderID } = req.params;

        if (!orderID) {
            return res.status(400).json({
                success: false,
                message: 'Order ID is required'
            });
        }

        // Generate PDF using PDFKit
        const rawPdf = await invoiceService.generateInvoicePDF(orderID);
        const pdfBuffer = Buffer.isBuffer(rawPdf) ? rawPdf : Buffer.from(rawPdf);

        // Set headers for PDF response
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="invoice-${orderID}.pdf"`);
        res.setHeader('Content-Length', pdfBuffer.length);

        // Send PDF buffer
        res.send(pdfBuffer);
    } catch (error) {
        console.error('[InvoiceController] Error downloading invoice:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to download invoice',
            error: error.message
        });
    }
};

// Generate and download shipping label as PDF (using PDFKit layout)
const downloadShippingLabel = async (req, res) => {
    try {
        const { orderID } = req.params;
        const {
            senderName,
            senderAddressLine1,
            senderAddressLine2,
            senderContact
        } = req.body || {};

        if (!orderID) {
            return res.status(400).json({
                success: false,
                message: 'Order ID is required'
            });
        }

        const pdfBuffer = await invoiceService.generateShippingLabelPDF(orderID, {
            senderName,
            senderAddressLine1,
            senderAddressLine2,
            senderContact
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="shipping-label-${orderID}.pdf"`);
        res.send(pdfBuffer);
    } catch (error) {
        console.error('[InvoiceController] Error downloading shipping label:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to download shipping label',
            error: error.message
        });
    }
};

module.exports = {
    generateInvoice,
    downloadInvoice,
    downloadShippingLabel
};
