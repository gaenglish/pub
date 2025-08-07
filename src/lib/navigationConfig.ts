// lib/navigationConfig.ts
import {Book, Code, Zap, Users, FileText, Settings, Globe, BookMarked} from 'lucide-react';

export interface CategoryConfig {
    id: string;
    label: string;
    icon: React.ComponentType<{ size?: number }>;
    order: number;
    description?: string;
}

// Configuration for categories - maps directory names to display info
export const categoryConfigs: Record<string, CategoryConfig> = {
    'ai-fundamentals': {
        id: 'ai-fundamentals',
        label: 'AI Fundamentals',
        icon: Zap,
        order: 1,
        description: 'Core concepts for AI development'
    },
    'platforms': {
        id: 'platforms',
        label: 'Platform Development',
        icon: Code,
        order: 2,
        description: 'Multi-platform development guides'
    },
    'tools': {
        id: 'tools',
        label: 'Tools & Setup',
        icon: Settings,
        order: 3,
        description: 'Development tools and configuration'
    },
    'deployment': {
        id: 'deployment',
        label: 'Deployment',
        icon: Globe,
        order: 4,
        description: 'Deployment and hosting guides'
    },
    'community': {
        id: 'community',
        label: 'Community',
        icon: Users,
        order: 5,
        description: 'Community resources and guides'
    },
    'other': {
        id: 'other',
        label: 'Other',
        icon: BookMarked,
        order: 5,
        description: 'Community resources and guides'
    },
};

// Default category for uncategorized articles
export const defaultCategory: CategoryConfig = {
    id: 'other',
    label: 'Other',
    icon: FileText,
    order: 999,
    description: 'Miscellaneous articles'
};

// Home navigation item
export const homeNavItem = {
    id: 'home',
    label: 'Home',
    icon: Book
};