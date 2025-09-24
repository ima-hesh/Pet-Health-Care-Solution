import axios from 'axios';

// Create axios instance
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to include JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log('API Request: Adding token to headers:', token.substring(0, 20) + '...');
        } else {
            console.log('API Request: No token found in localStorage');
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.log('API Response Error:', {
            status: error.response?.status,
            message: error.response?.data?.message,
            url: error.config?.url,
            method: error.config?.method
        });

        if (error.response?.status === 401) {
            console.log('API: 401 Unauthorized - clearing token and redirecting');
            // Only redirect to login if we're not already on the login page
            // This prevents infinite redirects during authentication checks
            if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                // Use a small delay to allow UserContext to handle the state change
                setTimeout(() => {
                    window.location.href = '/login';
                }, 100);
            }
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            console.log('API Login: Raw response:', response.data);
            // Extract data from the response structure: { success, message, data: { user data directly }, timestamp }
            const { data } = response.data;
            console.log('API Login: Extracted data:', data);
            return {
                user: data, // User data is directly in data, not data.user
                token: data.token,
                success: response.data.success,
                message: response.data.message
            };
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Login failed');
        }
    },

    register: async (userData) => {
        try {
            const response = await api.post('/auth/register', userData);
            // Extract data from the response structure: { success, message, data: { user }, timestamp }
            const { data } = response.data;
            return {
                user: data.user,
                success: response.data.success,
                message: response.data.message
            };
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Registration failed');
        }
    },

    getCurrentUser: async () => {
        try {
            const response = await api.get('/auth/me');
            console.log('API getCurrentUser: Raw response:', response.data);
            return response.data.data;
        } catch (error) {
            console.error('API getCurrentUser error:', error.response?.data);
            throw new Error(error.response?.data?.message || 'Failed to get user info');
        }
    },

    updateProfile: async (userData) => {
        try {
            console.log('API updateProfile: Sending data:', userData);
            const response = await api.put('/auth/me', userData);
            console.log('API updateProfile: Raw response:', response.data);
            return response.data.data;
        } catch (error) {
            console.error('API updateProfile error:', error.response?.data);
            throw new Error(error.response?.data?.message || 'Profile update failed');
        }
    },

    logout: async () => {
        try {
            const response = await api.post('/auth/logout');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Logout failed');
        }
    },

    // Admin functions
    getAllUsers: async () => {
        try {
            const response = await api.get('/auth/users');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get users');
        }
    },

    createUser: async (userData) => {
        try {
            const response = await api.post('/auth/users', userData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create user');
        }
    },

    updateUserAdmin: async (userId, userData) => {
        try {
            const response = await api.put(`/auth/users/${userId}`, userData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update user');
        }
    },

    deleteUser: async (userId) => {
        try {
            const response = await api.delete(`/auth/users/${userId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete user');
        }
    },

    getUserById: async (userId) => {
        try {
            const response = await api.get(`/auth/users/${userId}`);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get user');
        }
    },

    updateUserRole: async (userId, roleData) => {
        try {
            const response = await api.put(`/auth/users/${userId}/role`, roleData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update user role');
        }
    },

    enableUser: async (userId) => {
        try {
            const response = await api.put(`/auth/users/${userId}/enable`);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to enable user');
        }
    },

    disableUser: async (userId) => {
        try {
            const response = await api.put(`/auth/users/${userId}/disable`);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to disable user');
        }
    }
};

// Pets API
export const petsAPI = {
    getUserPets: async () => {
        try {
            const response = await api.get('/pets');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get pets');
        }
    },

    getPetById: async (petId) => {
        try {
            const response = await api.get(`/pets/${petId}`);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Pet not found');
        }
    },

    addPet: async (petData) => {
        try {
            const response = await api.post('/pets', petData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to add pet');
        }
    },

    createPetWithImage: async (formData) => {
        try {
            const response = await api.post('/pets/with-image', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create pet with image');
        }
    },

    uploadPetAvatar: async (petId, formData) => {
        try {
            const response = await api.post(`/pets/${petId}/upload-avatar`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to upload pet avatar');
        }
    },

    updatePet: async (petId, petData) => {
        try {
            const response = await api.put(`/pets/${petId}`, petData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update pet');
        }
    },

    deletePet: async (petId) => {
        try {
            const response = await api.delete(`/pets/${petId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete pet');
        }
    },

    addMedicalRecord: async (petId, recordData) => {
        try {
            const response = await api.post(`/pets/${petId}/medical-records`, recordData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to add medical record');
        }
    },

    addVaccination: async (petId, vaccinationData) => {
        try {
            const response = await api.post(`/pets/${petId}/vaccinations`, vaccinationData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to add vaccination');
        }
    },

    // Admin functions
    getAllPets: async () => {
        try {
            const response = await api.get('/pets/admin');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get all pets');
        }
    }
};

// Veterinarians API
export const vetsAPI = {
    getAllVets: async () => {
        try {
            const response = await api.get('/vets');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get veterinarians');
        }
    },

    getVetById: async (vetId) => {
        try {
            const response = await api.get(`/vets/${vetId}`);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Veterinarian not found');
        }
    },

    searchVetsByLocation: async (coordinates, radius = 10) => {
        try {
            const response = await api.get('/vets/search', {
                params: {
                    latitude: coordinates[0],
                    longitude: coordinates[1],
                    radius: radius
                }
            });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to search veterinarians');
        }
    },

    getDistricts: async () => {
        try {
            const response = await api.get('/vets/districts');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get districts');
        }
    },

    create: async (veterinarianData) => {
        try {
            const response = await api.post('/vets', veterinarianData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create veterinarian');
        }
    },

    update: async (vetId, veterinarianData) => {
        try {
            const response = await api.put(`/vets/${vetId}`, veterinarianData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update veterinarian');
        }
    },

    delete: async (vetId) => {
        try {
            const response = await api.delete(`/vets/${vetId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete veterinarian');
        }
    },

    uploadImage: async (vetId, formData) => {
        try {
            const response = await api.post(`/vets/${vetId}/upload-image`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to upload veterinarian image');
        }
    },

    createWithImage: async (formData) => {
        try {
            const response = await api.post('/vets/with-image', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create veterinarian with image');
        }
    }
};

// Products API
export const productsAPI = {
    getAllProducts: async (filters = {}) => {
        try {
            const response = await api.get('/products', { params: filters });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get products');
        }
    },

    getProductById: async (productId) => {
        try {
            const response = await api.get(`/products/${productId}`);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Product not found');
        }
    },

    getCategories: async () => {
        try {
            const response = await api.get('/products/categories');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get categories');
        }
    },

    // Admin functions
    getAll: async () => {
        try {
            const response = await api.get('/products/admin');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get products');
        }
    },

    create: async (productData) => {
        try {
            const response = await api.post('/products', productData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create product');
        }
    },

    update: async (productId, productData) => {
        try {
            const response = await api.put(`/products/${productId}`, productData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update product');
        }
    },

    uploadImage: async (productId, formData) => {
        try {
            const response = await api.post(`/products/${productId}/upload-image`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to upload product image');
        }
    },

    delete: async (productId) => {
        try {
            const response = await api.delete(`/products/${productId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete product');
        }
    }
};



// Orders API
export const ordersAPI = {
    getUserOrders: async () => {
        try {
            const response = await api.get('/orders');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get orders');
        }
    },

    createOrder: async (orderData) => {
        try {
            const response = await api.post('/orders', orderData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create order');
        }
    },

    getOrderById: async (orderId) => {
        try {
            const response = await api.get(`/orders/${orderId}`);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Order not found');
        }
    },

    // Admin functions
    getAll: async () => {
        try {
            const response = await api.get('/orders/admin');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get orders');
        }
    },

    update: async (orderId, orderData) => {
        try {
            const response = await api.put(`/orders/${orderId}`, orderData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update order');
        }
    },

    updateStatus: async (orderId, status) => {
        try {
            const response = await api.put(`/orders/${orderId}/status`, { status });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update order status');
        }
    },

    delete: async (orderId) => {
        try {
            const response = await api.delete(`/orders/${orderId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete order');
        }
    }
};

// Reminders API
export const remindersAPI = {
    getUserReminders: async () => {
        try {
            const response = await api.get('/reminders');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get reminders');
        }
    },

    createReminder: async (reminderData) => {
        try {
            const response = await api.post('/reminders', reminderData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create reminder');
        }
    },

    updateReminder: async (reminderId, reminderData) => {
        try {
            const response = await api.put(`/reminders/${reminderId}`, reminderData);
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update reminder');
        }
    },

    deleteReminder: async (reminderId) => {
        try {
            const response = await api.delete(`/reminders/${reminderId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete reminder');
        }
    }
};

// AI Chatbot API
export const aiAPI = {
    // Gemini AI API integration
    getGeminiResponse: async (message) => {
        try {
            const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-goog-api-key': 'AIzaSyBCly4uxiGYOByIbjlZpBQC1l0qgZ8yrxE'
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `You are a helpful AI assistant specializing in pet care and health. Please provide helpful, accurate, and professional advice about pets. User question: ${message}`
                                }
                            ]
                        }
                    ]
                })
            });

            if (!response.ok) {
                throw new Error(`Gemini API error: ${response.status}`);
            }

            const data = await response.json();
            const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';

            return {
                response: aiResponse,
                type: 'gemini',
                confidence: 0.9
            };
        } catch (error) {
            console.error('Gemini API error:', error);
            return {
                response: "I'm sorry, I'm having trouble connecting to the AI service right now. Please try again later or use the Health Assessment mode.",
                type: 'error',
                confidence: 0.0
            };
        }
    },

    // Legacy response system for health assessment mode
    getResponse: async (message) => {
        const lowerMessage = message.toLowerCase();

        // Basic symptom responses
        const symptomResponses = {
            "lethargy": "Lethargy in pets can be caused by various factors including illness, pain, or stress. Monitor your pet's behavior and contact a veterinarian if it persists for more than 24 hours.",
            "vomiting": "Occasional vomiting may be normal, but frequent vomiting could indicate a serious issue. Withhold food for 6-12 hours, then offer small amounts of water. Contact a vet if vomiting continues.",
            "diarrhea": "Diarrhea can lead to dehydration. Ensure your pet has access to clean water and consider a bland diet. Contact a vet if diarrhea persists for more than 24 hours.",
            "limping": "Limping could indicate injury, arthritis, or other conditions. Rest your pet and contact a veterinarian for proper diagnosis and treatment.",
            "loss of appetite": "A sudden loss of appetite can be concerning. Monitor your pet and contact a vet if they refuse food for more than 24 hours."
        };

        // Check for symptoms
        for (const [symptom, response] of Object.entries(symptomResponses)) {
            if (lowerMessage.includes(symptom)) {
                return {
                    response,
                    type: 'symptom',
                    confidence: 0.8
                };
            }
        }

        // Default response
        return {
            response: "I'm here to help with your pet's health questions. Please describe any symptoms or ask about general pet care topics like vaccination, nutrition, exercise, or grooming.",
            type: 'general',
            confidence: 0.5
        };
    },

    getHealthAssessment: async (petData) => {
        // Generate structured assessment data
        const assessmentData = {
            animalType: petData.type,
            breed: petData.breed,
            gender: petData.gender,
            age: petData.age,
            weight: petData.weight,
            symptom1: petData.symptom1,
            symptom2: petData.symptom2 || 'N/A',
            symptom3: petData.symptom3 || 'N/A',
            symptom4: petData.symptom4 || 'N/A',
            duration: petData.duration,
            appetiteLoss: petData.appetiteLoss,
            vomiting: petData.vomiting,
            diarrhea: petData.diarrhea,
            coughing: petData.coughing,
            laboredBreathing: petData.laboredBreathing,
            lameness: petData.lameness,
            skinLesions: petData.skinLesions,
            nasalDischarge: petData.nasalDischarge,
            eyeDischarge: petData.eyeDischarge,
            bodyTemperature: petData.bodyTemperature || 'N/A',
            heartRate: petData.heartRate || 'N/A'
        };

        // Generate disease predictions based on symptoms
        const predictions = generateDiseasePredictions(assessmentData);

        // Format the assessment result
        const formattedResult = formatAssessmentResult(assessmentData, predictions);

        return {
            formattedResult,
            predictions,
            assessmentData,
            confidence: 0.85
        };
    }
};

// Helper function to generate disease predictions
const generateDiseasePredictions = (data) => {
    const symptoms = [
        data.symptom1?.toLowerCase(),
        data.symptom2?.toLowerCase(),
        data.symptom3?.toLowerCase(),
        data.symptom4?.toLowerCase()
    ].filter(s => s && s !== 'n/a');

    const additionalSymptoms = {
        appetiteLoss: data.appetiteLoss === 'yes',
        vomiting: data.vomiting === 'yes',
        diarrhea: data.diarrhea === 'yes',
        coughing: data.coughing === 'yes',
        laboredBreathing: data.laboredBreathing === 'yes',
        lameness: data.lameness === 'yes',
        skinLesions: data.skinLesions === 'yes',
        nasalDischarge: data.nasalDischarge === 'yes',
        eyeDischarge: data.eyeDischarge === 'yes'
    };

    let predictions = [];

    // Fever + Vomiting + Diarrhea + Appetite Loss = Parvovirus (high confidence)
    if (symptoms.includes('fever') && additionalSymptoms.vomiting && additionalSymptoms.diarrhea && additionalSymptoms.appetiteLoss) {
        predictions.push({ disease: 'Parvovirus', confidence: 99.9 });
        predictions.push({ disease: 'Canine Parvovirus', confidence: 0.0 });
        predictions.push({ disease: 'Canine Distemper', confidence: 0.0 });
    }
    // Fever + Lethargy + Appetite Loss = General infection
    else if (symptoms.includes('fever') && symptoms.includes('lethargy') && additionalSymptoms.appetiteLoss) {
        predictions.push({ disease: 'Viral Infection', confidence: 85.0 });
        predictions.push({ disease: 'Bacterial Infection', confidence: 10.0 });
        predictions.push({ disease: 'Inflammatory Condition', confidence: 5.0 });
    }
    // Vomiting + Diarrhea = Gastrointestinal issue
    else if (additionalSymptoms.vomiting && additionalSymptoms.diarrhea) {
        predictions.push({ disease: 'Gastroenteritis', confidence: 75.0 });
        predictions.push({ disease: 'Food Intolerance', confidence: 15.0 });
        predictions.push({ disease: 'Parasitic Infection', confidence: 10.0 });
    }
    // Coughing + Labored Breathing = Respiratory issue
    else if (additionalSymptoms.coughing && additionalSymptoms.laboredBreathing) {
        predictions.push({ disease: 'Respiratory Infection', confidence: 80.0 });
        predictions.push({ disease: 'Allergic Reaction', confidence: 15.0 });
        predictions.push({ disease: 'Heart Condition', confidence: 5.0 });
    }
    // Lameness = Musculoskeletal issue
    else if (additionalSymptoms.lameness) {
        predictions.push({ disease: 'Musculoskeletal Injury', confidence: 70.0 });
        predictions.push({ disease: 'Arthritis', confidence: 20.0 });
        predictions.push({ disease: 'Joint Problem', confidence: 10.0 });
    }
    // Default predictions
    else {
        predictions.push({ disease: 'General Health Concern', confidence: 60.0 });
        predictions.push({ disease: 'Stress-Related Condition', confidence: 25.0 });
        predictions.push({ disease: 'Minor Ailment', confidence: 15.0 });
    }

    return predictions;
};

// Helper function to format the assessment result
const formatAssessmentResult = (data, predictions) => {
    return `## 📋 **Health Assessment Summary**

**Animal Details:**
• **Type:** ${data.animalType}
• **Breed:** ${data.breed}
• **Gender:** ${data.gender}
• **Age:** ${data.age} years
• **Weight:** ${data.weight} kg

**Primary Symptoms:**
• **Main Symptom:** ${data.symptom1}
${data.symptom2 && data.symptom2 !== 'N/A' ? `• **Secondary:** ${data.symptom2}` : ''}
${data.symptom3 && data.symptom3 !== 'N/A' ? `• **Additional:** ${data.symptom3}` : ''}
${data.symptom4 && data.symptom4 !== 'N/A' ? `• **Additional:** ${data.symptom4}` : ''}
• **Duration:** ${data.duration}

**Additional Symptoms:**
• Appetite Loss: ${data.appetiteLoss}
• Vomiting: ${data.vomiting}
• Diarrhea: ${data.diarrhea}
• Coughing: ${data.coughing}
• Labored Breathing: ${data.laboredBreathing}
• Lameness: ${data.lameness}
• Skin Lesions: ${data.skinLesions}
• Nasal Discharge: ${data.nasalDischarge}
• Eye Discharge: ${data.eyeDischarge}

**Vital Signs:**
• Body Temperature: ${data.bodyTemperature}°C
• Heart Rate: ${data.heartRate} bpm

## 🔎 **Top Predictions:**
1. **${predictions[0].disease}** — ${Math.round(predictions[0].confidence)}%
2. **${predictions[1].disease}** — ${Math.round(predictions[1].confidence)}%
3. **${predictions[2].disease}** — ${Math.round(predictions[2].confidence)}%

⚠️ **Important:** This is an assistive tool only. Please consult a veterinarian for proper diagnosis and treatment.`;
};


// Calendar API (Google Calendar integration)
export const calendarAPI = {
    addToCalendar: async (eventData) => {
        try {
            // Create Google Calendar event URL
            const startDate = new Date(eventData.startDate).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
            const endDate = new Date(eventData.endDate || new Date(new Date(eventData.startDate).getTime() + 60 * 60 * 1000)).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

            const eventDetails = {
                action: 'TEMPLATE',
                text: eventData.title,
                dates: `${startDate}/${endDate}`,
                details: eventData.description || '',
                location: eventData.location || '',
                trp: false,
                remind: '0'  // Set reminder to 0 minutes (exact time)
            };

            const googleCalendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams(eventDetails).toString()}`;

            // Open Google Calendar in a new tab
            window.open(googleCalendarUrl, '_blank');

            return {
                success: true,
                eventId: `event_${Date.now()}`,
                message: 'Google Calendar opened with event details'
            };
        } catch (error) {
            throw new Error('Failed to open Google Calendar');
        }
    },

    syncReminders: async (reminders) => {
        try {
            if (!reminders || reminders.length === 0) {
                return {
                    success: false,
                    message: 'No reminders to sync'
                };
            }

            // Create a batch of Google Calendar events
            const events = reminders.map(reminder => {
                const startDate = new Date(reminder.reminderDate);
                const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration

                return {
                    title: reminder.title,
                    description: reminder.description || `Pet reminder: ${reminder.type}`,
                    startDate: startDate.toISOString(),
                    endDate: endDate.toISOString(),
                    location: reminder.pet ? `Pet: ${reminder.pet.name}` : 'Pet Care Reminder'
                };
            });

            // For now, we'll open the first event in Google Calendar
            // In a full implementation, you might want to use Google Calendar API
            if (events.length > 0) {
                const firstEvent = events[0];
                const startDate = new Date(firstEvent.startDate).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
                const endDate = new Date(firstEvent.endDate).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

                const eventDetails = {
                    action: 'TEMPLATE',
                    text: firstEvent.title,
                    dates: `${startDate}/${endDate}`,
                    details: firstEvent.description,
                    location: firstEvent.location,
                    trp: false,
                    remind: '0'  // Set reminder to 0 minutes (exact time)
                };

                const googleCalendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams(eventDetails).toString()}`;
                window.open(googleCalendarUrl, '_blank');
            }

            return {
                success: true,
                syncedCount: events.length,
                message: `Opened Google Calendar with ${events.length} reminder${events.length > 1 ? 's' : ''}. You can add more events manually.`
            };
        } catch (error) {
            throw new Error('Failed to sync with Google Calendar');
        }
    },

    // Helper function to create individual calendar event
    createCalendarEvent: async (reminder) => {
        try {
            const startDate = new Date(reminder.reminderDate);
            const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration

            // Add status information to the title for completed/cancelled reminders
            let title = reminder.title;
            if (reminder.status === 'COMPLETED') {
                title = `✅ ${reminder.title}`;
            } else if (reminder.status === 'CANCELLED') {
                title = `❌ ${reminder.title}`;
            } else if (reminder.status === 'OVERDUE') {
                title = `⚠️ ${reminder.title}`;
            } else if (reminder.status === 'PENDING') {
                title = `⏰ ${reminder.title}`;
            }

            // Create a rich description for the calendar event
            let description = `🐾 PET CARE REMINDER\n\n`;

            // Add the title
            description += `📌 Title: ${reminder.title}\n\n`;

            // Add reminder type with emoji
            const typeEmojis = {
                'vaccination': '💉',
                'medication': '💊',
                'grooming': '✂️',
                'vet_visit': '🏥',
                'exercise': '🏃',
                'feeding': '🍽️',
                'other': '🔔'
            };

            const typeEmoji = typeEmojis[reminder.type] || '🔔';
            description += `${typeEmoji} Type: ${reminder.type.charAt(0).toUpperCase() + reminder.type.slice(1).replace('_', ' ')}\n`;

            // Add status with emphasis
            const statusEmojis = {
                'PENDING': '⏰',
                'COMPLETED': '✅',
                'CANCELLED': '❌',
                'OVERDUE': '⚠️'
            };
            const statusEmoji = statusEmojis[reminder.status] || '⏰';
            const statusText = reminder.status === 'COMPLETED' ? 'COMPLETED ✅' :
                reminder.status === 'CANCELLED' ? 'CANCELLED ❌' :
                    reminder.status === 'OVERDUE' ? 'OVERDUE ⚠️' :
                        'PENDING ⏰';
            description += `${statusEmoji} Status: ${statusText}\n`;

            // Add description if available
            if (reminder.description) {
                description += `\n📝 Description:\n${reminder.description}\n`;
            }

            // Add notes if available
            if (reminder.notes) {
                description += `\n📋 Notes:\n${reminder.notes}\n`;
            }

            // Add recurring information
            if (reminder.recurring) {
                description += `\n🔄 Recurring: ${reminder.recurrenceInterval}\n`;
            }

            // Add reminder date
            const reminderDate = new Date(reminder.reminderDate);
            const formattedDate = reminderDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            description += `\n📅 Scheduled: ${formattedDate}\n`;

            // Add notification information
            description += `\n⏰ Notification: Set to alert at the exact reminder time\n`;

            // Add footer with update information
            description += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
            description += `🐾 Pet Care Management System\n`;
            description += `Reminder ID: ${reminder.id}\n`;
            description += `Last Updated: ${new Date().toLocaleDateString()}`;

            const eventData = {
                title: title,
                description: description,
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),
                location: 'Pet Care Reminder'
            };

            return await calendarAPI.addToCalendar(eventData);
        } catch (error) {
            throw new Error('Failed to create calendar event');
        }
    },

    // Helper function to update existing calendar event
    updateCalendarEvent: async (reminder) => {
        try {
            // Since Google Calendar URL approach doesn't support updates,
            // we'll create a new event with clear instructions for the user
            const startDate = new Date(reminder.reminderDate);
            const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);

            // Add status information to the title
            let title = reminder.title;
            if (reminder.status === 'COMPLETED') {
                title = `✅ ${reminder.title}`;
            } else if (reminder.status === 'CANCELLED') {
                title = `❌ ${reminder.title}`;
            } else if (reminder.status === 'OVERDUE') {
                title = `⚠️ ${reminder.title}`;
            } else if (reminder.status === 'PENDING') {
                title = `⏰ ${reminder.title}`;
            }

            // Create a rich description with update instructions
            let description = `🐾 PET CARE REMINDER (UPDATED)\n\n`;
            description += `⚠️ IMPORTANT: This is an updated version of a previous reminder.\n`;
            description += `Please delete the old event with the same title and time.\n\n`;

            // Add the title
            description += `📌 Title: ${reminder.title}\n\n`;

            // Add reminder type with emoji
            const typeEmojis = {
                'vaccination': '💉',
                'medication': '💊',
                'grooming': '✂️',
                'vet_visit': '🏥',
                'exercise': '🏃',
                'feeding': '🍽️',
                'other': '🔔'
            };

            const typeEmoji = typeEmojis[reminder.type] || '🔔';
            description += `${typeEmoji} Type: ${reminder.type.charAt(0).toUpperCase() + reminder.type.slice(1).replace('_', ' ')}\n`;

            // Add status with emphasis
            const statusEmojis = {
                'PENDING': '⏰',
                'COMPLETED': '✅',
                'CANCELLED': '❌',
                'OVERDUE': '⚠️'
            };
            const statusEmoji = statusEmojis[reminder.status] || '⏰';
            const statusText = reminder.status === 'COMPLETED' ? 'COMPLETED ✅' :
                reminder.status === 'CANCELLED' ? 'CANCELLED ❌' :
                    reminder.status === 'OVERDUE' ? 'OVERDUE ⚠️' :
                        'PENDING ⏰';
            description += `${statusEmoji} Status: ${statusText}\n`;

            // Add description if available
            if (reminder.description) {
                description += `\n📝 Description:\n${reminder.description}\n`;
            }

            // Add notes if available
            if (reminder.notes) {
                description += `\n📋 Notes:\n${reminder.notes}\n`;
            }

            // Add recurring information
            if (reminder.recurring) {
                description += `\n🔄 Recurring: ${reminder.recurrenceInterval}\n`;
            }

            // Add reminder date
            const reminderDate = new Date(reminder.reminderDate);
            const formattedDate = reminderDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            description += `\n📅 Scheduled: ${formattedDate}\n`;

            // Add notification information
            description += `\n⏰ Notification: Set to alert at the exact reminder time\n`;

            // Add footer with update information
            description += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
            description += `🐾 Pet Care Management System\n`;
            description += `Reminder ID: ${reminder.id}\n`;
            description += `Updated: ${new Date().toLocaleDateString()}\n`;
            description += `⚠️ Please delete the old event with the same time`;

            const eventData = {
                title: title,
                description: description,
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),
                location: 'Pet Care Reminder (Updated)'
            };

            return await calendarAPI.addToCalendar(eventData);
        } catch (error) {
            throw new Error('Failed to update calendar event');
        }
    }
};

// Unified API Service
export const apiService = {
    // Auth methods
    login: authAPI.login,
    register: authAPI.register,
    getCurrentUser: authAPI.getCurrentUser,
    updateProfile: authAPI.updateProfile,
    logout: authAPI.logout,

    // Pet methods
    getUserPets: petsAPI.getUserPets,
    getPetById: petsAPI.getPetById,
    addPet: petsAPI.addPet,
    createPetWithImage: petsAPI.createPetWithImage,
    uploadPetAvatar: petsAPI.uploadPetAvatar,
    updatePet: petsAPI.updatePet,
    deletePet: petsAPI.deletePet,
    addHealthRecord: petsAPI.addMedicalRecord,
    addVaccination: petsAPI.addVaccination,

    // Veterinarian methods
    getAllVeterinarians: vetsAPI.getAllVets,
    getVetById: vetsAPI.getVetById,
    searchVetsByLocation: vetsAPI.searchVetsByLocation,
    getDistricts: vetsAPI.getDistricts,
    createVeterinarian: vetsAPI.create,
    updateVeterinarian: vetsAPI.update,
    deleteVeterinarian: vetsAPI.delete,
    uploadVeterinarianImage: vetsAPI.uploadImage,
    createVeterinarianWithImage: vetsAPI.createWithImage,

    // Product methods
    getAllProducts: productsAPI.getAllProducts,
    getProductById: productsAPI.getProductById,
    getCategories: productsAPI.getCategories,
    createProduct: productsAPI.create,
    updateProduct: productsAPI.update,
    uploadProductImage: productsAPI.uploadImage,
    deleteProduct: productsAPI.delete,
    createProductWithImage: async (formData) => {
        try {
            const response = await api.post('/products/with-image', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create product with image');
        }
    },

    // Order methods (read-only for admin)
    getUserOrders: ordersAPI.getUserOrders,
    createOrder: ordersAPI.createOrder,
    getOrderById: ordersAPI.getOrderById,
    getAllOrders: ordersAPI.getAll,
    updateOrder: ordersAPI.update,
    updateOrderStatus: ordersAPI.updateStatus,
    deleteOrder: ordersAPI.delete,

    // Admin User Management methods
    getAllUsers: authAPI.getAllUsers,
    createUser: authAPI.createUser,
    updateUserAdmin: authAPI.updateUserAdmin,
    deleteUser: authAPI.deleteUser,
    getUserById: authAPI.getUserById,
    updateUserRole: authAPI.updateUserRole,
    enableUser: authAPI.enableUser,
    disableUser: authAPI.disableUser,

    // Admin Pet Management (read-only - no admin endpoints for pets)
    getAllPets: async () => {
        try {
            // Use the admin pets endpoint to get all pets for admin view
            const response = await api.get('/pets/admin');
            return response.data.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to get pets');
        }
    },

    // AI methods
    getAIResponse: aiAPI.getResponse,
    getGeminiResponse: aiAPI.getGeminiResponse,
    getHealthAssessment: aiAPI.getHealthAssessment,

    // Reminder methods
    getUserReminders: remindersAPI.getUserReminders,
    createReminder: remindersAPI.createReminder,
    updateReminder: remindersAPI.updateReminder,
    deleteReminder: remindersAPI.deleteReminder,

    // Calendar methods
    addToCalendar: calendarAPI.addToCalendar,
    syncReminders: calendarAPI.syncReminders,
    createCalendarEvent: calendarAPI.createCalendarEvent,
    updateCalendarEvent: calendarAPI.updateCalendarEvent,

    // Cart methods (local storage based)
    addToCart: async (cartItem) => {
        try {
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const existingItem = cart.find(item => item.productId === cartItem.productId);

            if (existingItem) {
                existingItem.quantity += cartItem.quantity;
            } else {
                cart.push(cartItem);
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            return { success: true, message: 'Item added to cart' };
        } catch (error) {
            throw new Error('Failed to add item to cart');
        }
    },

    removeFromCart: async (productId) => {
        try {
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const updatedCart = cart.filter(item => item.productId !== productId);
            localStorage.setItem('cart', JSON.stringify(updatedCart));
            return { success: true, message: 'Item removed from cart' };
        } catch (error) {
            throw new Error('Failed to remove item from cart');
        }
    },

    getCart: async () => {
        try {
            return JSON.parse(localStorage.getItem('cart') || '[]');
        } catch (error) {
            return [];
        }
    },

    clearCart: async () => {
        try {
            localStorage.removeItem('cart');
            return { success: true, message: 'Cart cleared' };
        } catch (error) {
            throw new Error('Failed to clear cart');
        }
    },

    // Wishlist methods (local storage based)
    addToWishlist: async (productId) => {
        try {
            const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            if (!wishlist.includes(productId)) {
                wishlist.push(productId);
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
            }
            return { success: true, message: 'Item added to wishlist' };
        } catch (error) {
            throw new Error('Failed to add item to wishlist');
        }
    },

    removeFromWishlist: async (productId) => {
        try {
            const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            const updatedWishlist = wishlist.filter(id => id !== productId);
            localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
            return { success: true, message: 'Item removed from wishlist' };
        } catch (error) {
            throw new Error('Failed to remove item from wishlist');
        }
    },

    getWishlist: async () => {
        try {
            return JSON.parse(localStorage.getItem('wishlist') || '[]');
        } catch (error) {
            return [];
        }
    }
};

export default api; 