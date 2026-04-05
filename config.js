// ============================================
// CONFIGURATION - Edit these values
// ============================================

const CONFIG = {
    // Cloudflare Web Analytics Token
    cloudflareToken: 'cloudflareToken',

    // Google Apps Script Web App URL
    appsScriptUrl: 'https://script.google.com/macros/sdsfg',

    // ============================================
    // 1. PERSONAL DETAILS
    // ============================================
    personal: {
        name: 'Vijay Kumbhare',
        caste: 'RajGound',
        dateOfBirth: '06-07-1994',
        bloodGroup: 'A +',
        height: '5\'7"',
        weight: '60 kg',
        education: 'BBA',
        occupation: 'IT',
        company: 'Perfect Utility',
        annualIncome: '6.6 LPA',
        phone: '9373867831',
        email: 'kumbharev71@gmail.com',
        photo: 'vijay_p1.jpeg'
    },

    // ============================================
    // 2. FAMILY BACKGROUND
    // ============================================
    family: {
        fatherName: 'Shankar Kumbhare',
        fatherOccupation: 'No',
        motherName: 'Sunita Kumbhare',
        motherOccupation: 'Housewife',
        siblings: {
            // brothers: 0,
            sisters: 2
        },
        // familyType: 'Nuclear',  // Joint / Nuclear
        // familyStatus: 'Lower Middle Class'  // Lower Middle / Middle / Upper Middle / Rich
    },

    // ============================================
    // 3. OTHER DETAILS
    // ============================================
    other: {
        // Add up to 3 addresses
        addresses: [
            {
                label: 'Native Place',
                line1: 'Minimata Nagar',
                line2: 'Bhandra Road',
                line3: 'Nagpur',
                city: 'Nagpur',
                // state: 'Maharashatra',
                // country: 'India',
                pincode: '440008'
            },
                           
            
            {
                label: 'Temporary Address',
                line1: '97, Block 7',
                line2: 'Vidyanagar Flat',
                line3: 'IIM Road, behind ITC Narmada Hotel',
                city: 'Ahmedabad',
                // state: 'Gujarat',
                // country: 'India',
                pincode: '380015'
            }
        ],
        languagesKnown: 'Marathi, Hindi, English',
        // religion: 'Hindu',
        // hobbies: 'Reading, Coding, Traveling',
        // partnerExpectations: 'Simple, educated, family-oriented'
    },

    // Social links (set to null to hide)
    social: {
        linkedin: 'https://linkedin.com/in/yourprofile',
        twitter: 'https://x.com/yourhandle'
    },

    // Image Protection Settings
    imageProtection: {
        disableRightClick: true,    // Prevent right-click context menu
        disableDrag: true,          // Prevent dragging images
        disableTouchHold: false,     // Prevent long-press on mobile
        disableSelection: true      // Prevent selecting images
    },

    // Gallery Images - Add individual watermark for each image
    gallery: [
        { src: 'vijay01.png', watermark: 'Vijay Kumbhare | Sept-2025' },
        { src: 'vijay02.png', watermark: 'Vijay Kumbhare | Sept-2025' },
        { src: 'vijay03.png', watermark: 'Vijay Kumbhare | Sept-2025' },
        { src: 'vijay04.png', watermark: 'Vijay Kumbhare | Sept-2025' },
        { src: 'vijay05.jpg', watermark: 'Vijay Kumbhare | Sept-2025' },
        { src: 'vijay06.jpg', watermark: 'Vijay Kumbhare | Sept-2025' },
    ],

    // Social Media Preview Settings (for WhatsApp, Facebook, Twitter)
    // IMPORTANT: Use FULL URL (with https://) for image and url to work on WhatsApp/social media
    socialPreview: {
        title: 'Vijay Kumbhare - Biodata',
        description: 'Personal Biodata - View my profile',
        image: 'https://kumbharev.github.io/bio-data/vijay01.jpeg',  // Use FULL URL for WhatsApp preview
        url: 'https://kumbharev.github.io/bio-data/'
    }
};
