// lib/navigation.ts
import { Book, Code, Zap, Users } from 'lucide-react';

export const navigation = [
    { id: 'home', label: 'Home', icon: Book },
    {
        id: 'ai-fundamentals',
        label: 'AI Fundamentals',
        icon: Zap,
        children: [
            {
                id: 'llm-integration',
                label: 'LLM Integration',
                file: 'ai-fundamentals/llm-integration.md'
            },
            {
                id: 'prompt-engineering',
                label: 'Prompt Engineering',
                file: 'ai-fundamentals/prompt-engineering.md'
            },
            {
                id: 'vector-databases',
                label: 'Vector Databases',
                file: 'ai-fundamentals/vector-databases.md'
            },
            {
                id: 'ai-debugging',
                label: 'AI-Assisted Debugging',
                file: 'ai-fundamentals/ai-debugging.md'
            }
        ]
    },
    {
        id: 'platforms',
        label: 'Platform Development',
        icon: Code,
        children: [
            {
                id: 'cross-platform',
                label: 'Cross-Platform Frameworks',
                file: 'platforms/cross-platform.md'
            },
            {
                id: 'native-dev',
                label: 'Native Development',
                file: 'platforms/native-development.md'
            },
            {
                id: 'cloud-deploy',
                label: 'Cloud Deployment',
                file: 'platforms/cloud-deployment.md'
            }
        ]
    },
    {
        id: 'community',
        label: 'Community',
        icon: Users,
        file: 'community/overview.md'
    }
];