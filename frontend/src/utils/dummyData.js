// User data
export const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        phone: "+1234567890",
        address: "123 Main St, City, State 12345",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        role: "user",
        createdAt: "2024-01-15"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        phone: "+1234567891",
        address: "456 Oak Ave, City, State 12345",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        role: "user",
        createdAt: "2024-01-20"
    },
    {
        id: 3,
        name: "Admin User",
        email: "admin@example.com",
        phone: "+1234567892",
        address: "789 Admin St, City, State 12345",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        role: "admin",
        createdAt: "2024-01-10"
    }
];

// Pet data
export const pets = [
    {
        id: 1,
        userId: 1,
        name: "Buddy",
        type: "dog",
        breed: "Golden Retriever",
        age: 3,
        weight: 65,
        color: "Golden",
        microchipId: "CHIP123456",
        avatar: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=150&h=150&fit=crop",
        medicalHistory: [
            {
                id: 1,
                date: "2024-01-10",
                condition: "Annual Checkup",
                diagnosis: "Healthy",
                treatment: "Vaccination booster",
                vet: "Dr. Sarah Johnson",
                notes: "All vitals normal, weight stable"
            },
            {
                id: 2,
                date: "2023-12-15",
                condition: "Ear Infection",
                diagnosis: "Otitis externa",
                treatment: "Antibiotic ear drops",
                vet: "Dr. Sarah Johnson",
                notes: "Cleared up within 5 days"
            }
        ],
        vaccinations: [
            {
                id: 1,
                name: "Rabies",
                date: "2024-01-10",
                nextDue: "2025-01-10",
                status: "completed"
            },
            {
                id: 2,
                name: "DHPP",
                date: "2024-01-10",
                nextDue: "2025-01-10",
                status: "completed"
            },
            {
                id: 3,
                name: "Bordetella",
                date: "2023-11-15",
                nextDue: "2024-11-15",
                status: "upcoming"
            }
        ]
    },
    {
        id: 2,
        userId: 1,
        name: "Whiskers",
        type: "cat",
        breed: "Persian",
        age: 2,
        weight: 12,
        color: "White",
        microchipId: "CHIP789012",
        avatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&h=150&fit=crop",
        medicalHistory: [
            {
                id: 3,
                date: "2024-01-05",
                condition: "Annual Checkup",
                diagnosis: "Healthy",
                treatment: "Vaccination booster",
                vet: "Dr. Michael Chen",
                notes: "All vitals normal, weight stable"
            }
        ],
        vaccinations: [
            {
                id: 4,
                name: "FVRCP",
                date: "2024-01-05",
                nextDue: "2025-01-05",
                status: "completed"
            },
            {
                id: 5,
                name: "Rabies",
                date: "2024-01-05",
                nextDue: "2025-01-05",
                status: "completed"
            }
        ]
    }
];

// Veterinarian data
export const veterinarians = [
    {
        id: 1,
        name: "Dr. Priya Fernando",
        specialization: "General Practice & Surgery",
        clinic: "Colombo Pet Care Center",
        address: "123 Galle Road, Colombo 03",
        district: "Colombo",
        city: "Colombo",
        phone: "+94 11 234 5678",
        email: "priya.fernando@colombopetcare.lk",
        website: "https://www.colombopetcare.lk",
        description: "Experienced veterinarian specializing in general practice and surgical procedures for dogs and cats. Over 10 years of experience in pet healthcare.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
        workingHours: {
            monday: "8:00 AM - 6:00 PM",
            tuesday: "8:00 AM - 6:00 PM",
            wednesday: "8:00 AM - 6:00 PM",
            thursday: "8:00 AM - 6:00 PM",
            friday: "8:00 AM - 6:00 PM",
            saturday: "8:00 AM - 2:00 PM",
            sunday: "Closed"
        },
        latitude: 6.9271,
        longitude: 79.8612,
        active: true,
        createdAt: "2023-01-15"
    },
    {
        id: 2,
        name: "Dr. Rajesh Perera",
        specialization: "Feline Medicine & Dentistry",
        clinic: "Cat Specialist Clinic",
        address: "456 Independence Avenue, Colombo 07",
        district: "Colombo",
        city: "Colombo",
        phone: "+94 11 345 6789",
        email: "rajesh.perera@catspecialist.lk",
        website: "https://www.catspecialist.lk",
        description: "Dedicated feline specialist with expertise in cat dentistry, behavioral issues, and chronic disease management. Certified in advanced feline medicine.",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
        workingHours: {
            monday: "9:00 AM - 7:00 PM",
            tuesday: "9:00 AM - 7:00 PM",
            wednesday: "9:00 AM - 7:00 PM",
            thursday: "9:00 AM - 7:00 PM",
            friday: "9:00 AM - 7:00 PM",
            saturday: "9:00 AM - 3:00 PM",
            sunday: "Closed"
        },
        latitude: 6.9041,
        longitude: 79.8544,
        active: true,
        createdAt: "2023-03-20"
    },
    {
        id: 3,
        name: "Dr. Nimali Silva",
        specialization: "Emergency & Critical Care",
        clinic: "24/7 Pet Emergency Hospital",
        address: "789 Marine Drive, Colombo 01",
        district: "Colombo",
        city: "Colombo",
        phone: "+94 11 456 7890",
        email: "nimali.silva@petemergency.lk",
        website: "https://www.petemergency.lk",
        description: "Emergency veterinarian providing 24/7 critical care services. Specialized in trauma surgery, emergency medicine, and intensive care for pets.",
        image: "https://images.unsplash.com/photo-1594824475544-3b0b3b3b3b3b?w=300&h=300&fit=crop&crop=face",
        workingHours: {
            monday: "24/7",
            tuesday: "24/7",
            wednesday: "24/7",
            thursday: "24/7",
            friday: "24/7",
            saturday: "24/7",
            sunday: "24/7"
        },
        latitude: 6.9319,
        longitude: 79.8478,
        active: true,
        createdAt: "2023-02-10"
    },
    {
        id: 4,
        name: "Dr. Kamal Wickramasinghe",
        specialization: "Avian & Exotic Pets",
        clinic: "Exotic Pet Care Center",
        address: "321 Horton Place, Colombo 07",
        district: "Colombo",
        city: "Colombo",
        phone: "+94 11 567 8901",
        email: "kamal.wickramasinghe@exoticpets.lk",
        website: "https://www.exoticpets.lk",
        description: "Specialist in avian and exotic pet medicine including birds, rabbits, reptiles, and small mammals. Advanced training in exotic animal care.",
        image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face",
        workingHours: {
            monday: "9:00 AM - 5:00 PM",
            tuesday: "9:00 AM - 5:00 PM",
            wednesday: "9:00 AM - 5:00 PM",
            thursday: "9:00 AM - 5:00 PM",
            friday: "9:00 AM - 5:00 PM",
            saturday: "9:00 AM - 1:00 PM",
            sunday: "Closed"
        },
        latitude: 6.9024,
        longitude: 79.8607,
        active: true,
        createdAt: "2023-04-05"
    },
    {
        id: 5,
        name: "Dr. Anjali Jayawardena",
        specialization: "Dermatology & Internal Medicine",
        clinic: "Pet Skin & Health Clinic",
        address: "654 Kynsey Road, Colombo 08",
        district: "Colombo",
        city: "Colombo",
        phone: "+94 11 678 9012",
        email: "anjali.jayawardena@petskin.lk",
        website: "https://www.petskin.lk",
        description: "Board-certified dermatologist and internal medicine specialist. Expert in treating skin conditions, allergies, and complex internal diseases in pets.",
        image: "https://images.unsplash.com/photo-1594824475544-3b0b3b3b3b3b?w=300&h=300&fit=crop&crop=face",
        workingHours: {
            monday: "8:30 AM - 5:30 PM",
            tuesday: "8:30 AM - 5:30 PM",
            wednesday: "8:30 AM - 5:30 PM",
            thursday: "8:30 AM - 5:30 PM",
            friday: "8:30 AM - 5:30 PM",
            saturday: "8:30 AM - 12:30 PM",
            sunday: "Closed"
        },
        latitude: 6.8899,
        longitude: 79.8575,
        active: true,
        createdAt: "2023-05-12"
    },
    {
        id: 6,
        name: "Dr. Suresh Mendis",
        specialization: "Orthopedic Surgery",
        clinic: "Pet Orthopedic Center",
        address: "987 Bauddhaloka Mawatha, Colombo 07",
        district: "Colombo",
        city: "Colombo",
        phone: "+94 11 789 0123",
        email: "suresh.mendis@petortho.lk",
        website: "https://www.petortho.lk",
        description: "Specialized orthopedic surgeon for pets. Expert in joint replacements, fracture repairs, and advanced surgical procedures for musculoskeletal conditions.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
        workingHours: {
            monday: "8:00 AM - 6:00 PM",
            tuesday: "8:00 AM - 6:00 PM",
            wednesday: "8:00 AM - 6:00 PM",
            thursday: "8:00 AM - 6:00 PM",
            friday: "8:00 AM - 6:00 PM",
            saturday: "8:00 AM - 2:00 PM",
            sunday: "Closed"
        },
        latitude: 6.8969,
        longitude: 79.8575,
        active: true,
        createdAt: "2023-06-18"
    }
];

// Product data for marketplace
export const products = [
    {
        id: 1,
        name: "Premium Dog Food",
        category: "Food",
        subcategory: "Dog Food",
        price: 45.99,
        originalPrice: 59.99,
        rating: 4.5,
        reviews: 234,
        description: "High-quality premium dog food with real meat and vegetables. Suitable for all adult dogs.",
        image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=300&h=300&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=300&h=300&fit=crop"
        ],
        stock: 50,
        weight: "15 lbs",
        brand: "PetHealth Premium",
        features: ["Grain-free", "Real meat", "No artificial preservatives"],
        inStock: true
    },
    {
        id: 2,
        name: "Cat Scratching Post",
        category: "Toys",
        subcategory: "Cat Toys",
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.3,
        reviews: 156,
        description: "Multi-level cat scratching post with sisal rope and plush platforms.",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop"
        ],
        stock: 25,
        weight: "8 lbs",
        brand: "CatComfort",
        features: ["Sisal rope", "Multiple levels", "Stable base"],
        inStock: true
    },
    {
        id: 3,
        name: "Pet Health Monitor",
        category: "Health",
        subcategory: "Monitoring",
        price: 199.99,
        originalPrice: 249.99,
        rating: 4.8,
        reviews: 89,
        description: "Smart pet health monitor that tracks activity, sleep, and vital signs.",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop"
        ],
        stock: 15,
        weight: "0.5 lbs",
        brand: "PetTech",
        features: ["Activity tracking", "Sleep monitoring", "Mobile app", "Waterproof"],
        inStock: true
    },
    {
        id: 4,
        name: "Flea & Tick Treatment",
        category: "Health",
        subcategory: "Parasite Control",
        price: 34.99,
        originalPrice: 44.99,
        rating: 4.6,
        reviews: 312,
        description: "Monthly flea and tick prevention treatment for dogs and cats.",
        image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=300&h=300&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=300&h=300&fit=crop"
        ],
        stock: 100,
        weight: "0.1 lbs",
        brand: "PetShield",
        features: ["Monthly treatment", "Waterproof", "Vet recommended"],
        inStock: true
    }
];

// AI Chatbot responses
export const aiResponses = {
    symptoms: {
        "lethargy": "Lethargy in pets can be caused by various factors including illness, pain, or stress. Monitor your pet's behavior and contact a veterinarian if it persists for more than 24 hours.",
        "vomiting": "Occasional vomiting may be normal, but frequent vomiting could indicate a serious issue. Withhold food for 6-12 hours, then offer small amounts of water. Contact a vet if vomiting continues.",
        "diarrhea": "Diarrhea can lead to dehydration. Ensure your pet has access to clean water and consider a bland diet. Contact a vet if diarrhea persists for more than 24 hours.",
        "limping": "Limping could indicate injury, arthritis, or other conditions. Rest your pet and contact a veterinarian for proper diagnosis and treatment.",
        "loss of appetite": "A sudden loss of appetite can be concerning. Monitor your pet and contact a vet if they refuse food for more than 24 hours."
    },
    general: {
        "vaccination": "Regular vaccinations are crucial for your pet's health. Core vaccines protect against serious diseases. Consult your veterinarian for a vaccination schedule.",
        "nutrition": "A balanced diet is essential for your pet's health. Choose high-quality food appropriate for your pet's age, size, and health condition.",
        "exercise": "Regular exercise helps maintain your pet's physical and mental health. The amount needed varies by breed, age, and health status.",
        "grooming": "Regular grooming keeps your pet clean and healthy. It also helps you detect skin issues, parasites, or other health problems early."
    }
};

// Appointments data
export const appointments = [
    {
        id: 1,
        userId: 1,
        petId: 1,
        vetId: 1,
        date: "2024-02-15",
        time: "10:00 AM",
        type: "Annual Checkup",
        status: "confirmed",
        notes: "Annual vaccination and health check",
        createdAt: "2024-01-20"
    },
    {
        id: 2,
        userId: 1,
        petId: 2,
        vetId: 2,
        date: "2024-02-20",
        time: "2:00 PM",
        type: "Dental Cleaning",
        status: "pending",
        notes: "Regular dental cleaning and check",
        createdAt: "2024-01-25"
    }
];

// Orders data
export const orders = [
    {
        id: 1,
        userId: 1,
        orderNumber: "ORD-001",
        items: [
            { productId: 1, quantity: 2, price: 4599, name: "Premium Dog Food", image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=150&h=150&fit=crop" },
            { productId: 4, quantity: 1, price: 3499, name: "Cat Toy Set", image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=150&h=150&fit=crop" }
        ],
        subtotal: 12697,
        shippingCost: 500,
        tax: 0,
        total: 13197,
        status: "delivered",
        paymentMethod: "COD",
        shippingAddress: {
            street: "123 Main St",
            city: "Colombo",
            state: "Western Province",
            zipCode: "00100",
            country: "Sri Lanka"
        },
        orderDate: "2024-01-15",
        deliveryDate: "2024-01-18"
    },
    {
        id: 2,
        userId: 1,
        orderNumber: "ORD-002",
        items: [
            { productId: 2, quantity: 1, price: 2999, name: "Dog Leash", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=150&h=150&fit=crop" }
        ],
        subtotal: 2999,
        shippingCost: 500,
        tax: 0,
        total: 3499,
        status: "processing",
        paymentMethod: "COD",
        shippingAddress: {
            street: "123 Main St",
            city: "Colombo",
            state: "Western Province",
            zipCode: "00100",
            country: "Sri Lanka"
        },
        orderDate: "2024-01-25",
        deliveryDate: null
    }
];

// Districts data for veterinarian locator
export const districts = [
    {
        id: 1,
        name: "Colombo 01",
        coordinates: [6.9319, 79.8478],
        vets: [3]
    },
    {
        id: 2,
        name: "Colombo 03",
        coordinates: [6.9271, 79.8612],
        vets: [1]
    },
    {
        id: 3,
        name: "Colombo 07",
        coordinates: [6.9041, 79.8544],
        vets: [2, 4, 6]
    },
    {
        id: 4,
        name: "Colombo 08",
        coordinates: [6.8899, 79.8575],
        vets: [5]
    }
];

// Reminders data
export const reminders = [
    {
        id: 1,
        userId: 1,
        petId: 1,
        type: "vaccination",
        title: "Buddy - Rabies Vaccine Due",
        description: "Buddy's rabies vaccination is due in 2 weeks",
        dueDate: "2025-01-10",
        status: "pending",
        createdAt: "2024-01-15"
    },
    {
        id: 2,
        userId: 1,
        petId: 1,
        type: "medication",
        title: "Buddy - Flea Treatment",
        description: "Apply monthly flea treatment to Buddy",
        dueDate: "2024-02-15",
        status: "pending",
        createdAt: "2024-01-15"
    }
];

// Services data
export const services = [
    {
        _id: 1,
        name: "Vaccination",
        description: "Complete vaccination services for pets",
        price: 75.00,
        duration: "30 minutes",
        category: "Health",
        status: "active",
        createdAt: "2024-01-15"
    },
    {
        _id: 2,
        name: "Dental Cleaning",
        description: "Professional dental cleaning and checkup",
        price: 120.00,
        duration: "45 minutes",
        category: "Dental",
        status: "active",
        createdAt: "2024-01-16"
    },
    {
        _id: 3,
        name: "Grooming",
        description: "Full grooming service including bath and trim",
        price: 60.00,
        duration: "60 minutes",
        category: "Grooming",
        status: "active",
        createdAt: "2024-01-17"
    }
];

// Dashboard API for admin
export const dashboardAPI = {
    getStats: async (token) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        return {
            totalUsers: users.length,
            totalOrders: orders.length,
            totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
            totalAppointments: appointments.length,
            totalServices: services.length,
            recentOrders: orders.slice(-5).map(order => ({
                _id: order.id,
                contactInfo: { name: users.find(u => u.id === order.userId)?.name || 'Unknown' },
                totalAmount: order.total,
                status: order.status
            })),
            recentAppointments: appointments.slice(-5).map(appointment => ({
                _id: appointment.id,
                pet: pets.find(p => p.id === appointment.petId)?.name || 'Unknown',
                service: appointment.type,
                date: appointment.date,
                time: appointment.time,
                status: appointment.status
            }))
        };
    }
}; 