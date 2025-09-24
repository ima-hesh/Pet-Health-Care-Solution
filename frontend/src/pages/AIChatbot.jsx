import { useState, useRef, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { aiAPI } from '../utils/apiService';
import { toast } from 'react-hot-toast';
import {
    PaperAirplaneIcon,
    SparklesIcon,
    UserIcon,
    ChatBubbleLeftRightIcon,
    ArrowPathIcon,
    HeartIcon
} from '@heroicons/react/24/outline';

const AIChatbot = () => {
    const { user } = useUser();
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'bot',
            content: "Hello! I'm your AI pet health assistant. I offer two ways to help you:\n\n💬 **AI Chat** - Ask me anything about pet care and get instant AI-powered responses\n\n🏥 **Health Assessment** - Structured questionnaire to predict potential health issues\n\nWhich option would you like to use?",
            timestamp: new Date()
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [chatMode, setChatMode] = useState(null); // null, 'gemini', 'assessment'
    const [assessmentMode, setAssessmentMode] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [petData, setPetData] = useState({
        type: '',
        breed: '',
        gender: '',
        age: '',
        weight: '',
        symptom1: '',
        symptom2: '',
        symptom3: '',
        symptom4: '',
        duration: '',
        appetiteLoss: '',
        vomiting: '',
        diarrhea: '',
        coughing: '',
        laboredBreathing: '',
        lameness: '',
        skinLesions: '',
        nasalDischarge: '',
        eyeDischarge: '',
        bodyTemperature: '',
        heartRate: ''
    });
    const [assessmentResult, setAssessmentResult] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const symptomOptions = [
        'Appetite Loss',
        'Coughing',
        'Decreased Milk Yield',
        'Dehydration',
        'Diarrhea',
        'Eye Discharge',
        'Fever',
        'Labored Breathing',
        'Lameness',
        'Lethargy',
        'Loss of Appetite',
        'Nasal Discharge',
        'Reduced Appetite',
        'Reduced Milk Production',
        'Reduced Mobility',
        'Reduced Wool Growth',
        'Reduced Wool Production',
        'Skin Lesions',
        'Sneezing',
        'Swelling',
        'Swollen Joints',
        'Swollen Legs',
        'Vomiting',
        'Weight Loss'
    ];

    const animalTypeOptions = [
        'Dog',
        'Cat',
        'Cattle',
        'Horse',
        'Sheep',
        'Goat',
        'Pig',
        'Chicken',
        'Duck',
        'Rabbit',
        'Hamster',
        'Guinea Pig',
        'Bird',
        'Fish',
        'Reptile',
        'Other'
    ];

    const assessmentSteps = [
        {
            question: "What type of animal are we assessing?",
            field: 'type',
            type: 'select',
            options: animalTypeOptions,
            required: true
        },
        {
            question: "What breed is your pet?",
            field: 'breed',
            type: 'text',
            required: true
        },
        {
            question: "What is your pet's gender?",
            field: 'gender',
            type: 'select',
            options: ['Male', 'Female'],
            required: true
        },
        {
            question: "How old is your pet? (in years)",
            field: 'age',
            type: 'text',
            required: true
        },
        {
            question: "What is your pet's current weight? (in kg)",
            field: 'weight',
            type: 'text',
            required: true
        },
        {
            question: "What is the primary symptom?",
            field: 'symptom1',
            type: 'select',
            options: symptomOptions,
            required: true
        },
        {
            question: "What is the second symptom? (optional)",
            field: 'symptom2',
            type: 'select',
            options: ['None', ...symptomOptions],
            required: false
        },
        {
            question: "What is the third symptom? (optional)",
            field: 'symptom3',
            type: 'select',
            options: ['None', ...symptomOptions],
            required: false
        },
        {
            question: "What is the fourth symptom? (optional)",
            field: 'symptom4',
            type: 'select',
            options: ['None', ...symptomOptions],
            required: false
        },
        {
            question: "How long have these symptoms been present? (e.g., '3 days', '2 weeks', '48h')",
            field: 'duration',
            type: 'text',
            required: true
        },
        {
            question: "Is your pet experiencing appetite loss?",
            field: 'appetiteLoss',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Is your pet vomiting?",
            field: 'vomiting',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Is your pet experiencing diarrhea?",
            field: 'diarrhea',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Is your pet coughing?",
            field: 'coughing',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Is your pet experiencing labored breathing?",
            field: 'laboredBreathing',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Is your pet showing signs of lameness?",
            field: 'lameness',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Does your pet have any skin lesions?",
            field: 'skinLesions',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Does your pet have nasal discharge?",
            field: 'nasalDischarge',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "Does your pet have eye discharge?",
            field: 'eyeDischarge',
            type: 'select',
            options: ['Yes', 'No'],
            required: true
        },
        {
            question: "What is your pet's body temperature? (in °C) - Optional",
            field: 'bodyTemperature',
            type: 'text',
            required: false
        },
        {
            question: "What is your pet's heart rate? (in bpm) - Optional",
            field: 'heartRate',
            type: 'text',
            required: false
        }
    ];

    const selectAIChatMode = () => {
        setChatMode('gemini');
        setAssessmentMode(false);

        const aiMessage = {
            id: Date.now(),
            type: 'bot',
            content: "💬 **AI Chat Mode Activated**\n\nYou can now ask me anything about pet care, health, behavior, nutrition, or any other pet-related questions. I'll provide AI-powered responses to help you!\n\nWhat would you like to know about your pet?",
            timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
    };

    const startHealthAssessment = () => {
        setChatMode('assessment');
        setAssessmentMode(true);
        setCurrentStep(0);
        setPetData({
            type: '',
            breed: '',
            gender: '',
            age: '',
            weight: '',
            symptom1: '',
            symptom2: '',
            symptom3: '',
            symptom4: '',
            duration: '',
            appetiteLoss: '',
            vomiting: '',
            diarrhea: '',
            coughing: '',
            laboredBreathing: '',
            lameness: '',
            skinLesions: '',
            nasalDischarge: '',
            eyeDischarge: '',
            bodyTemperature: '',
            heartRate: ''
        });
        setAssessmentResult(null);

        const assessmentMessage = {
            id: Date.now(),
            type: 'bot',
            content: "🏥 **Health Assessment Mode Activated**\n\nI'll ask you a series of questions about your pet to provide a comprehensive health assessment and disease prediction.\n\nLet's start:\n\n" + assessmentSteps[0].question,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, assessmentMessage]);

        // Show options for first question if it's a select type
        if (assessmentSteps[0].type === 'select') {
            showAssessmentOptions(0);
        }
    };

    const handleAssessmentInput = (value) => {
        const currentField = assessmentSteps[currentStep].field;
        const currentStepData = assessmentSteps[currentStep];

        // Handle "None" selection for optional symptoms
        const processedValue = (value === 'None' && !currentStepData.required) ? '' : value;

        setPetData(prev => ({ ...prev, [currentField]: processedValue }));

        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: value,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);

        if (currentStep < assessmentSteps.length - 1) {
            const nextStep = currentStep + 1;
            setCurrentStep(nextStep);

            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: assessmentSteps[nextStep].question,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMessage]);

            // Show options for select type questions
            if (assessmentSteps[nextStep].type === 'select') {
                showAssessmentOptions(nextStep);
            }
        } else {
            // Complete assessment
            completeAssessment();
        }
    };

    const showAssessmentOptions = (stepIndex) => {
        const step = assessmentSteps[stepIndex];
        const options = step.options || [];

        // Add options as a single group of clickable badges
        const optionMessages = options.map((option, index) => ({
            id: Date.now() + index + 1000,
            type: 'option',
            content: option,
            field: step.field,
            timestamp: new Date()
        }));

        setMessages(prev => [...prev, ...optionMessages]);
    };

    const handleOptionClick = (option, field) => {
        // Add user selection message
        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: option,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);

        // Process the selection
        const currentStepData = assessmentSteps[currentStep];
        const processedValue = (option === 'None' && !currentStepData.required) ? '' : option;

        setPetData(prev => ({ ...prev, [field]: processedValue }));

        // Remove option messages
        setMessages(prev => prev.filter(msg => msg.type !== 'option'));

        if (currentStep < assessmentSteps.length - 1) {
            const nextStep = currentStep + 1;
            setCurrentStep(nextStep);

            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: assessmentSteps[nextStep].question,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMessage]);

            // Show options for next select type question
            if (assessmentSteps[nextStep].type === 'select') {
                showAssessmentOptions(nextStep);
            }
        } else {
            // Complete assessment
            completeAssessment();
        }
    };

    const skipCurrentQuestion = () => {
        const currentField = assessmentSteps[currentStep].field;
        setPetData(prev => ({ ...prev, [currentField]: '' }));

        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: 'Skip',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);

        // Remove any option messages
        setMessages(prev => prev.filter(msg => msg.type !== 'option'));

        if (currentStep < assessmentSteps.length - 1) {
            const nextStep = currentStep + 1;
            setCurrentStep(nextStep);

            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: assessmentSteps[nextStep].question,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMessage]);

            // Show options for next select type question
            if (assessmentSteps[nextStep].type === 'select') {
                showAssessmentOptions(nextStep);
            }
        } else {
            // Complete assessment
            completeAssessment();
        }
    };

    const completeAssessment = async () => {
        setIsLoading(true);

        try {
            // Prepare data for Flask API
            const assessmentData = {
                Animal_Type: petData.type,
                Breed: petData.breed,
                Age: parseInt(petData.age) || 0,
                Gender: petData.gender,
                Weight: parseFloat(petData.weight) || 0,
                Symptom_1: petData.symptom1 || '',
                Symptom_2: petData.symptom2 || '',
                Symptom_3: petData.symptom3 || '',
                Symptom_4: petData.symptom4 || '',
                Duration: petData.duration || '',
                Appetite_Loss: petData.appetiteLoss === 'Yes' ? 1 : 0,
                Vomiting: petData.vomiting === 'Yes' ? 1 : 0,
                Diarrhea: petData.diarrhea === 'Yes' ? 1 : 0,
                Coughing: petData.coughing === 'Yes' ? 1 : 0,
                Labored_Breathing: petData.laboredBreathing === 'Yes' ? 1 : 0,
                Lameness: petData.lameness === 'Yes' ? 1 : 0,
                Skin_Lesions: petData.skinLesions === 'Yes' ? 1 : 0,
                Nasal_Discharge: petData.nasalDischarge === 'Yes' ? 1 : 0,
                Eye_Discharge: petData.eyeDischarge === 'Yes' ? 1 : 0,
                Body_Temperature: parseFloat(petData.bodyTemperature) || null,
                Heart_Rate: parseInt(petData.heartRate) || null
            };

            // Call Flask API
            const response = await fetch('http://127.0.0.1:5000/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(assessmentData)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setAssessmentResult(result);

            // Format the result for display
            const topPredictions = result.topk.map(pred =>
                `${pred.label} (${(pred.prob * 100).toFixed(1)}%)`
            ).join(', ');

            const resultMessage = {
                id: Date.now(),
                type: 'bot',
                content: `## 🩺 **Health Assessment Results**\n\n**Species:** ${result.species}\n\n**Top Predictions:**\n${result.topk.map((pred, index) =>
                    `${index + 1}. **${pred.label}** - ${(pred.prob * 100).toFixed(1)}% confidence`
                ).join('\n')}\n\n**Note:** ${result.note}\n\n**Masked by Species:** ${result.masked_by_species ? 'Yes' : 'No'}`,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, resultMessage]);

            // Get Gemini recommendations
            const recommendationPrompt = `Based on this pet health assessment, provide specific recommendations:

Animal: ${petData.type} (${petData.breed})
Age: ${petData.age} years, Weight: ${petData.weight}kg
Gender: ${petData.gender}

Symptoms: ${petData.symptom1}${petData.symptom2 ? ', ' + petData.symptom2 : ''}${petData.symptom3 ? ', ' + petData.symptom3 : ''}${petData.symptom4 ? ', ' + petData.symptom4 : ''}
Duration: ${petData.duration}

Additional symptoms: Appetite Loss: ${petData.appetiteLoss}, Vomiting: ${petData.vomiting}, Diarrhea: ${petData.diarrhea}, Coughing: ${petData.coughing}, Labored Breathing: ${petData.laboredBreathing}, Lameness: ${petData.lameness}, Skin Lesions: ${petData.skinLesions}, Nasal Discharge: ${petData.nasalDischarge}, Eye Discharge: ${petData.eyeDischarge}

Vital signs: Temperature: ${petData.bodyTemperature || 'N/A'}°C, Heart Rate: ${petData.heartRate || 'N/A'} bpm

Top predictions: ${topPredictions}

Please provide:
1. Immediate actions the owner should take
2. When to seek veterinary care
3. Home care recommendations
4. Warning signs to watch for
5. Prevention tips

Format as clear, actionable advice for pet owners.`;

            const geminiResponse = await aiAPI.getGeminiResponse(recommendationPrompt);

            const recommendationMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: `## 🩺 **Professional Recommendations**\n\n${geminiResponse.response}`,
                responseType: 'gemini',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, recommendationMessage]);

            // Add restart option
            const restartMessage = {
                id: Date.now() + 2,
                type: 'bot',
                content: "Would you like to start a new health assessment or ask me something else?",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, restartMessage]);

        } catch (error) {
            console.error('Health assessment error:', error);
            toast.error('Failed to complete health assessment');
            const errorMessage = {
                id: Date.now(),
                type: 'bot',
                content: "I'm sorry, I'm having trouble processing your assessment right now. Please try again or contact a veterinarian for immediate assistance.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
            setAssessmentMode(false);
        }
    };

    const restartAssessment = () => {
        setChatMode(null);
        setAssessmentMode(false);
        setCurrentStep(0);
        setPetData({
            type: '',
            breed: '',
            gender: '',
            age: '',
            weight: '',
            symptom1: '',
            symptom2: '',
            symptom3: '',
            symptom4: '',
            duration: '',
            appetiteLoss: '',
            vomiting: '',
            diarrhea: '',
            coughing: '',
            laboredBreathing: '',
            lameness: '',
            skinLesions: '',
            nasalDischarge: '',
            eyeDischarge: '',
            bodyTemperature: '',
            heartRate: ''
        });
        setAssessmentResult(null);

        const restartMessage = {
            id: Date.now(),
            type: 'bot',
            content: "Chat reset! I offer two ways to help you:\n\n💬 **AI Chat** - Ask me anything about pet care and get instant AI-powered responses\n\n🏥 **Health Assessment** - Structured questionnaire to predict potential health issues\n\nWhich option would you like to use?",
            timestamp: new Date()
        };
        setMessages(prev => [...prev, restartMessage]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading) return;

        const lowerInput = inputMessage.toLowerCase();
        const currentInput = inputMessage; // Store the input before clearing
        setInputMessage(''); // Clear input immediately

        // Mode selection logic
        if (!chatMode) {
            if (lowerInput.includes('ai chat') || lowerInput.includes('chat')) {
                selectAIChatMode();
                return;
            }
            if (lowerInput.includes('health assessment') || lowerInput.includes('assessment') || lowerInput.includes('health')) {
                startHealthAssessment();
                return;
            }
        }

        // Check if user wants to restart assessment
        if (lowerInput.includes('restart') || lowerInput.includes('new assessment') || lowerInput.includes('start fresh')) {
            restartAssessment();
            return;
        }

        // If in assessment mode, handle assessment input
        if (assessmentMode) {
            handleAssessmentInput(currentInput);
            return;
        }

        // Regular chat mode (both Gemini and legacy)
        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: currentInput,
            timestamp: new Date()
        };

        setMessages(prev => {
            console.log('Adding user message:', userMessage);
            console.log('Current messages:', prev);
            return [...prev, userMessage];
        });

        setIsLoading(true);

        try {
            let response;
            if (chatMode === 'gemini') {
                response = await aiAPI.getGeminiResponse(currentInput);
            } else {
                response = await aiAPI.getResponse(currentInput);
            }

            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: response.response,
                timestamp: new Date(),
                confidence: response.confidence,
                responseType: response.type
            };

            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            toast.error('Failed to get response from AI');
            const errorMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: "I'm sorry, I'm having trouble processing your request right now. Please try again in a moment.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const quickQuestions = [
        "My dog is vomiting, what should I do?",
        "When should I vaccinate my cat?",
        "How much exercise does my pet need?",
        "What's the best diet for my pet?",
        "My cat is not eating, should I worry?",
        "How often should I bathe my dog?"
    ];

    const handleQuickQuestion = (question) => {
        setInputMessage(question);
        // Automatically submit the question
        setTimeout(() => {
            const userMessage = {
                id: Date.now(),
                type: 'user',
                content: question,
                timestamp: new Date()
            };

            setMessages(prev => {
                console.log('Adding quick question message:', userMessage);
                console.log('Current messages:', prev);
                return [...prev, userMessage];
            });
            setIsLoading(true);

            // All quick questions use Gemini API
            aiAPI.getGeminiResponse(question).then(response => {
                const botMessage = {
                    id: Date.now() + 1,
                    type: 'bot',
                    content: response.response,
                    timestamp: new Date(),
                    confidence: response.confidence,
                    responseType: response.type
                };
                setMessages(prev => [...prev, botMessage]);
            }).catch(error => {
                toast.error('Failed to get response from AI');
                const errorMessage = {
                    id: Date.now() + 1,
                    type: 'bot',
                    content: "I'm sorry, I'm having trouble processing your request right now. Please try again in a moment.",
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, errorMessage]);
            }).finally(() => {
                setIsLoading(false);
            });
        }, 100);
    };

    const formatTimestamp = (timestamp) => {
        return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatAIResponse = (text) => {
        if (!text) return text;

        // Split by double line breaks to create paragraphs
        const paragraphs = text.split('\n\n');

        return paragraphs.map((paragraph, index) => {
            // Check if paragraph contains markdown-style headers with colon
            if (paragraph.startsWith('**') && paragraph.includes(':**')) {
                const headerMatch = paragraph.match(/\*\*(.*?):\*\*/);
                if (headerMatch) {
                    const headerText = headerMatch[1];
                    const content = paragraph.replace(/\*\*(.*?):\*\*/, '').trim();
                    return (
                        <div key={index} className="mb-3">
                            <h4 className="font-semibold text-gray-900 mb-2 text-sm">{headerText}</h4>
                            <div className="text-sm text-gray-700 whitespace-pre-wrap">{content}</div>
                        </div>
                    );
                }
            }

            // Check if paragraph contains markdown headers (##)
            if (paragraph.startsWith('##')) {
                const headerText = paragraph.replace(/^##\s*/, '').replace(/\*\*(.*?)\*\*/g, '$1');
                return (
                    <div key={index} className="mb-4">
                        <h3 className="font-bold text-gray-900 text-base mb-2">{headerText}</h3>
                    </div>
                );
            }

            // Check if paragraph contains simple bold text (like **AI Chat**)
            if (paragraph.includes('**') && !paragraph.includes('*   **') && !paragraph.includes('•')) {
                const formattedText = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                return (
                    <div key={index} className="mb-3 text-sm text-gray-700 whitespace-pre-wrap">
                        <div dangerouslySetInnerHTML={{ __html: formattedText }} />
                    </div>
                );
            }

            // Check if paragraph contains numbered list with bold text (like "1. **Parvovirus** - 94.2% confidence")
            if (paragraph.match(/^\d+\.\s*\*\*.*\*\*/m)) {
                const lines = paragraph.split('\n');
                return (
                    <div key={index} className="mb-3">
                        {lines.map((line, lineIndex) => {
                            if (line.trim().match(/^\d+\.\s*\*\*.*\*\*/)) {
                                const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                                return (
                                    <div key={lineIndex} className="text-sm text-gray-700 mb-1">
                                        <div dangerouslySetInnerHTML={{ __html: formattedLine }} />
                                    </div>
                                );
                            }
                            return (
                                <div key={lineIndex} className="text-sm text-gray-700 mb-1">
                                    {line}
                                </div>
                            );
                        })}
                    </div>
                );
            }

            // Check if paragraph contains bullet points
            if (paragraph.includes('*   **') || paragraph.includes('•')) {
                const lines = paragraph.split('\n');
                const listItems = lines.filter(line => line.trim().startsWith('*') || line.trim().startsWith('•'));
                const nonListContent = lines.filter(line => !line.trim().startsWith('*') && !line.trim().startsWith('•'));

                return (
                    <div key={index} className="mb-3">
                        {nonListContent.length > 0 && (
                            <div className="text-sm text-gray-700 mb-2 whitespace-pre-wrap">
                                {nonListContent.join('\n')}
                            </div>
                        )}
                        {listItems.length > 0 && (
                            <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                                {listItems.map((item, itemIndex) => (
                                    <li key={itemIndex} className="ml-2">
                                        {item.replace(/^\*?\s*/, '').replace(/\*\*(.*?)\*\*/g, '$1')}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                );
            }

            // Regular paragraph
            return (
                <div key={index} className="mb-3 text-sm text-gray-700 whitespace-pre-wrap">
                    {paragraph}
                </div>
            );
        });
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="text-center">
                <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full">
                        <ChatBubbleLeftRightIcon className="h-8 w-8 text-white" />
                    </div>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Pet Health Assistant</h1>
                <p className="text-gray-600">
                    Get instant health advice and guidance for your pets
                </p>
            </div>

            {/* Mode Selection */}
            {!chatMode && (
                <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Your Chat Mode</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                            onClick={selectAIChatMode}
                            className="p-6 bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-lg hover:border-green-300 transition-all text-left group"
                        >
                            <div className="flex items-center space-x-3 mb-3">
                                <div className="p-2 bg-green-500 rounded-full">
                                    <SparklesIcon className="h-6 w-6 text-white" />
                                </div>
                                <h4 className="text-lg font-semibold text-green-900">AI Chat</h4>
                            </div>
                            <p className="text-sm text-green-700 mb-3">
                                Ask me anything about pet care, health, behavior, nutrition, or any other pet-related questions. Get instant AI-powered responses!
                            </p>
                            <div className="text-xs text-green-600 font-medium group-hover:text-green-800">
                                Click to start →
                            </div>
                        </button>

                        <button
                            onClick={startHealthAssessment}
                            className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-200 rounded-lg hover:border-blue-300 transition-all text-left group"
                        >
                            <div className="flex items-center space-x-3 mb-3">
                                <div className="p-2 bg-blue-500 rounded-full">
                                    <HeartIcon className="h-6 w-6 text-white" />
                                </div>
                                <h4 className="text-lg font-semibold text-blue-900">Health Assessment</h4>
                            </div>
                            <p className="text-sm text-blue-700 mb-3">
                                Complete a structured questionnaire about your pet to get a comprehensive health assessment and disease prediction.
                            </p>
                            <div className="text-xs text-blue-600 font-medium group-hover:text-blue-800">
                                Click to start →
                            </div>
                        </button>
                    </div>
                </div>
            )}

            {/* Quick Questions */}
            <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Questions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {quickQuestions.map((question, index) => (
                        <button
                            key={index}
                            onClick={() => handleQuickQuestion(question)}
                            className="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                        >
                            {question}
                        </button>
                    ))}
                </div>
            </div>

            {/* Mode Indicator */}
            {chatMode && (
                <div className={`card ${chatMode === 'gemini' ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200'}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-full ${chatMode === 'gemini' ? 'bg-green-100' : 'bg-blue-100'}`}>
                                {chatMode === 'gemini' ? (
                                    <SparklesIcon className="h-5 w-5 text-green-600" />
                                ) : (
                                    <HeartIcon className="h-5 w-5 text-blue-600" />
                                )}
                            </div>
                            <div>
                                <h3 className={`font-semibold ${chatMode === 'gemini' ? 'text-green-900' : 'text-blue-900'}`}>
                                    {chatMode === 'gemini' ? '💬 AI Chat Mode' : '🏥 Health Assessment Mode'}
                                </h3>
                                <p className={`text-sm ${chatMode === 'gemini' ? 'text-green-700' : 'text-blue-700'}`}>
                                    {chatMode === 'gemini'
                                        ? 'Ask me anything about pet care!'
                                        : `Step ${currentStep + 1} of ${assessmentSteps.length}`
                                    }
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={restartAssessment}
                            className={`flex items-center space-x-2 px-3 py-2 text-sm bg-white border rounded-lg transition-colors ${chatMode === 'gemini'
                                ? 'border-green-300 text-green-700 hover:bg-green-50'
                                : 'border-blue-300 text-blue-700 hover:bg-blue-50'
                                }`}
                        >
                            <ArrowPathIcon className="h-4 w-4" />
                            <span>Switch Mode</span>
                        </button>
                    </div>
                    {chatMode === 'assessment' && (
                        <div className="mt-3">
                            <div className="w-full bg-blue-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${((currentStep + 1) / assessmentSteps.length) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Chat Interface */}
            <div className="card h-96 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message, index) => {
                        // Check if this is the start of a group of options
                        const isOptionGroup = message.type === 'option' &&
                            (index === 0 || messages[index - 1].type !== 'option');

                        // Check if this is the end of a group of options
                        const isEndOfOptionGroup = message.type === 'option' &&
                            (index === messages.length - 1 || messages[index + 1].type !== 'option');

                        // Get all options in the current group
                        const optionGroup = isOptionGroup ?
                            messages.slice(index).filter(msg => msg.type === 'option') : [];

                        return (
                            <div key={message.id}>
                                {isOptionGroup && (
                                    <div className="mb-3">
                                        <p className="text-sm text-gray-600 font-medium mb-2">Choose an option:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {optionGroup.map((option) => (
                                                <button
                                                    key={option.id}
                                                    onClick={() => handleOptionClick(option.content, option.field)}
                                                    className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-blue-100 hover:bg-blue-200 text-blue-800 border border-blue-200 hover:border-blue-300 transition-all duration-200 cursor-pointer hover:shadow-sm"
                                                >
                                                    {option.content}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {message.type !== 'option' && (
                                    <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div
                                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${message.type === 'user'
                                                ? 'bg-blue-500 text-white'
                                                : 'bg-gray-100 text-gray-900'
                                                }`}
                                        >
                                            <div className="flex items-start space-x-2">
                                                {message.type === 'bot' && (
                                                    <SparklesIcon className="h-4 w-4 text-primary-500 mt-0.5 flex-shrink-0" />
                                                )}
                                                <div className="flex-1">
                                                    {message.responseType === 'gemini' || message.type === 'bot' ? (
                                                        <div>{formatAIResponse(message.content)}</div>
                                                    ) : (
                                                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                                    )}
                                                    {message.confidence && (
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Confidence: {Math.round(message.confidence * 100)}%
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <p className={`text-xs mt-1 ${message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                                                }`}>
                                                {formatTimestamp(message.timestamp)}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-gray-100 text-gray-900 max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <SparklesIcon className="h-4 w-4 text-primary-500" />
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Form */}
                <div className="border-t border-gray-200 p-4">
                    {assessmentMode ? (
                        assessmentSteps[currentStep].type === 'select' ? (
                            // Hide input for select questions - options are shown as clickable messages
                            <div className="text-center text-gray-500 text-sm">
                                Please select an option from above
                            </div>
                        ) : (
                            // Show input for text questions
                            <div className="space-y-4">
                                <div className="flex space-x-3">
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            value={inputMessage}
                                            onChange={(e) => setInputMessage(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && !e.shiftKey) {
                                                    e.preventDefault();
                                                    handleAssessmentInput(inputMessage);
                                                    setInputMessage('');
                                                }
                                            }}
                                            placeholder="Enter your answer..."
                                            className="input-field"
                                            disabled={isLoading}
                                        />
                                    </div>
                                    <button
                                        onClick={() => handleAssessmentInput(inputMessage)}
                                        disabled={!inputMessage.trim() || isLoading}
                                        className="btn-primary px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <PaperAirplaneIcon className="h-5 w-5" />
                                    </button>
                                </div>
                                {!assessmentSteps[currentStep].required && (
                                    <div className="flex justify-center">
                                        <button
                                            onClick={skipCurrentQuestion}
                                            disabled={isLoading}
                                            className="text-sm text-gray-500 hover:text-gray-700 underline disabled:opacity-50"
                                        >
                                            Skip this question (optional)
                                        </button>
                                    </div>
                                )}
                            </div>
                        )
                    ) : (
                        <form onSubmit={handleSubmit} className="flex space-x-3">
                            <div className="flex-1">
                                <input
                                    type="text"
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && !e.shiftKey) {
                                            e.preventDefault();
                                            handleSubmit(e);
                                        }
                                    }}
                                    placeholder={
                                        !chatMode ? "Choose: 'AI Chat' or 'Health Assessment'" :
                                            chatMode === 'gemini' ? "Ask me anything about pets..." :
                                                "Ask about your pet's health..."
                                    }
                                    className="input-field"
                                    disabled={isLoading}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={!inputMessage.trim() || isLoading}
                                className="btn-primary px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <PaperAirplaneIcon className="h-5 w-5" />
                            </button>
                        </form>
                    )}
                </div>
            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card text-center">
                    <div className="p-3 bg-blue-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                        <SparklesIcon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
                    <p className="text-sm text-gray-600">
                        Advanced AI technology provides accurate health guidance
                    </p>
                </div>

                <div className="card text-center">
                    <div className="p-3 bg-green-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                        <ChatBubbleLeftRightIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">24/7 Available</h3>
                    <p className="text-sm text-gray-600">
                        Get instant answers anytime, day or night
                    </p>
                </div>

                <div className="card text-center">
                    <div className="p-3 bg-purple-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                        <UserIcon className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Personalized</h3>
                    <p className="text-sm text-gray-600">
                        Tailored advice based on your pet's specific needs
                    </p>
                </div>
            </div>

            {/* Disclaimer */}
            <div className="card bg-yellow-50 border-yellow-200">
                <div className="flex items-start space-x-3">
                    <div className="p-1 bg-yellow-100 rounded-full">
                        <SparklesIcon className="h-4 w-4 text-yellow-600" />
                    </div>
                    <div>
                        <h4 className="font-medium text-yellow-900 mb-1">Important Disclaimer</h4>
                        <p className="text-sm text-yellow-800">
                            This AI assistant provides general guidance and should not replace professional veterinary care.
                            Always consult with a qualified veterinarian for serious health concerns or emergencies.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIChatbot; 