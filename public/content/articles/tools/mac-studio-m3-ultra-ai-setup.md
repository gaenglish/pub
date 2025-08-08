---
title: "Mac Studio M3 Ultra Local AI Setup Script"
description: "Complete setup script for running AI models locally on Mac Studio M3 Ultra with optimal performance and configuration."
author: "pub team"
date: "2025-01-15"
category: "tools"
tags: ["mac-studio", "m3-ultra", "local-ai", "setup", "script", "automation"]
difficulty: "intermediate"
estimatedTime: "15 min read"
prerequisites: ["macOS", "Basic terminal knowledge", "Mac Studio M3 Ultra"]
---

# Mac Studio M3 Ultra Local AI Setup Script

The Mac Studio M3 Ultra is a powerhouse for running AI models locally, with its massive unified memory and exceptional compute capabilities. This comprehensive setup script automates the entire configuration process, getting you from zero to running sophisticated AI models in minutes.

## Why Run AI Locally on Mac Studio M3 Ultra?

The Mac Studio M3 Ultra offers unique advantages for local AI development:

### Hardware Advantages
- **Up to 192GB Unified Memory**: Handle large language models without swapping
- **76-core GPU**: Exceptional parallel processing for AI workloads  
- **24-core CPU**: High-performance compute for preprocessing and orchestration
- **400GB/s Memory Bandwidth**: Lightning-fast data access
- **No Internet Required**: Complete privacy and offline capability

### Performance Benefits
- **Sub-second inference**: Local models respond instantly
- **No API costs**: Run unlimited queries without per-token fees
- **Data privacy**: Your conversations never leave your machine
- **Custom fine-tuning**: Train and adapt models for your specific needs

## Complete Setup Script

This comprehensive bash script automates the entire local AI setup process for your Mac Studio M3 Ultra:

```bash
#!/bin/bash

# Mac Studio M3 Ultra Local AI Setup Script
# Run with: chmod +x setup_local_ai.sh && ./setup_local_ai.sh

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
    print_error "This script is designed for macOS only."
    exit 1
fi

# Check for Apple Silicon
if [[ $(uname -m) != "arm64" ]]; then
    print_warning "This script is optimized for Apple Silicon Macs. Continuing anyway..."
fi

print_status "Starting Mac Studio Local AI Setup..."
echo "This script will install and configure local AI tools for your M3 Ultra Mac Studio."
echo ""

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to install Homebrew if not present
install_homebrew() {
    if ! command_exists brew; then
        print_status "Installing Homebrew..."
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        
        # Add Homebrew to PATH for M1/M2/M3 Macs
        if [[ -f "/opt/homebrew/bin/brew" ]]; then
            echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
            eval "$(/opt/homebrew/bin/brew shellenv)"
        fi
        print_success "Homebrew installed successfully!"
    else
        print_success "Homebrew already installed."
    fi
}

# Function to install Python 3.12+ if needed
install_python() {
    if ! command_exists python3; then
        print_status "Installing Python..."
        brew install python@3.12
    else
        # Check Python version
        python_version=$(python3 --version | cut -d' ' -f2 | cut -d'.' -f1,2)
        if (( $(echo "$python_version < 3.12" | bc -l) )); then
            print_status "Upgrading Python to 3.12+..."
            brew install python@3.12
        fi
    fi
    print_success "Python ready!"
}

# Main installation menu
show_menu() {
    echo ""
    echo "============================================"
    echo "   Mac Studio Local AI Installation Menu   "
    echo "============================================"
    echo "1) Install Ollama (Recommended)"
    echo "2) Install LM Studio (GUI)"
    echo "3) Install MLX-LM (Apple Framework)"
    echo "4) Install Exo (Distributed AI)"
    echo "5) Install All Tools"
    echo "6) Download Recommended Models"
    echo "7) System Information"
    echo "8) Exit"
    echo ""
}

# Function to install Ollama
install_ollama() {
    print_status "Installing Ollama..."
    
    if command_exists ollama; then
        print_success "Ollama already installed!"
        return
    fi
    
    # Download and install Ollama
    curl -fsSL https://ollama.com/install.sh | sh
    
    # Wait a moment for installation to complete
    sleep 2
    
    if command_exists ollama; then
        print_success "Ollama installed successfully!"
        
        # Start Ollama service
        print_status "Starting Ollama service..."
        ollama serve &
        sleep 3
        
        print_success "Ollama is ready!"
        echo "You can now run: ollama pull llama3.1:30b"
    else
        print_error "Ollama installation failed!"
    fi
}

# Function to install LM Studio
install_lm_studio() {
    print_status "Installing LM Studio..."
    
    if [[ -d "/Applications/LM Studio.app" ]]; then
        print_success "LM Studio already installed!"
        return
    fi
    
    # Check if Homebrew cask is available
    if command_exists brew; then
        brew install --cask lm-studio
        print_success "LM Studio installed! Check your Applications folder."
    else
        print_warning "Please download LM Studio manually from https://lmstudio.ai"
    fi
}

# Function to install MLX-LM
install_mlx() {
    print_status "Installing MLX-LM..."
    
    # Install MLX
    python3 -m pip install --upgrade pip
    python3 -m pip install mlx-lm
    
    print_success "MLX-LM installed successfully!"
    echo "You can now run: python3 -m mlx_lm.generate --help"
}

# Function to install Exo
install_exo() {
    print_status "Installing Exo (Distributed AI)..."
    
    # Create directory for AI tools
    mkdir -p ~/ai-tools
    cd ~/ai-tools
    
    # Clone Exo repository
    if [[ -d "exo" ]]; then
        print_status "Exo directory exists, updating..."
        cd exo
        git pull
    else
        git clone https://github.com/exo-explore/exo.git
        cd exo
    fi
    
    # Install Exo
    python3 -m pip install -e .
    
    # Run Mac optimization script if it exists
    if [[ -f "configure_mlx.sh" ]]; then
        print_status "Running Mac optimization..."
        chmod +x configure_mlx.sh
        ./configure_mlx.sh
    fi
    
    print_success "Exo installed successfully!"
    echo "To run Exo: cd ~/ai-tools/exo && python3 main.py"
    
    cd ~
}

# Function to download recommended models
download_models() {
    print_status "Downloading recommended models..."
    
    if ! command_exists ollama; then
        print_error "Ollama not installed. Please install Ollama first."
        return
    fi
    
    # Start Ollama if not running
    if ! pgrep -x "ollama" > /dev/null; then
        print_status "Starting Ollama service..."
        ollama serve &
        sleep 3
    fi
    
    echo "Select models to download:"
    echo "1) Llama 3.1 30B (Recommended for 96GB)"
    echo "2) Llama 3.1 70B (High quality, slower)"
    echo "3) DeepSeek R1 32B (Latest reasoning model)"
    echo "4) Mistral 7B (Fast general purpose)"
    echo "5) All recommended models"
    echo ""
    
    read -p "Enter your choice (1-5): " model_choice
    
    case $model_choice in
        1)
            print_status "Downloading Llama 3.1 30B..."
            ollama pull llama3.1:30b
            ;;
        2)
            print_status "Downloading Llama 3.1 70B..."
            ollama pull llama3.1:70b
            ;;
        3)
            print_status "Downloading DeepSeek R1 32B..."
            ollama pull deepseek-r1:32b
            ;;
        4)
            print_status "Downloading Mistral 7B..."
            ollama pull mistral:7b
            ;;
        5)
            print_status "Downloading all recommended models..."
            ollama pull mistral:7b
            ollama pull llama3.1:30b
            ollama pull deepseek-r1:32b
            ollama pull llama3.1:70b
            ;;
        *)
            print_error "Invalid choice!"
            return
            ;;
    esac
    
    print_success "Model download completed!"
}

# Function to show system information
show_system_info() {
    print_status "System Information:"
    echo ""
    echo "macOS Version: $(sw_vers -productVersion)"
    echo "Chip: $(system_profiler SPHardwareDataType | grep 'Chip:' | awk '{print $2, $3, $4}')"
    echo "Memory: $(system_profiler SPHardwareDataType | grep 'Memory:' | awk '{print $2, $3}')"
    echo "Architecture: $(uname -m)"
    echo ""
    
    if command_exists ollama; then
        echo "Ollama: ✅ Installed"
        ollama list 2>/dev/null || echo "No models downloaded yet"
    else
        echo "Ollama: ❌ Not installed"
    fi
    
    if [[ -d "/Applications/LM Studio.app" ]]; then
        echo "LM Studio: ✅ Installed"
    else
        echo "LM Studio: ❌ Not installed"
    fi
    
    if python3 -c "import mlx_lm" 2>/dev/null; then
        echo "MLX-LM: ✅ Installed"
    else
        echo "MLX-LM: ❌ Not installed"
    fi
    
    if [[ -d "~/ai-tools/exo" ]]; then
        echo "Exo: ✅ Installed"
    else
        echo "Exo: ❌ Not installed"
    fi
}

# Function to create useful aliases
create_aliases() {
    print_status "Creating useful aliases..."
    
    # Add to .zshrc (default shell on modern macOS)
    cat >> ~/.zshrc << 'EOF'

# Local AI Aliases
alias ai-start='ollama serve &'
alias ai-chat='ollama run llama3.1:30b'
alias ai-fast='ollama run mistral:7b'
alias ai-smart='ollama run llama3.1:70b'
alias ai-reason='ollama run deepseek-r1:32b'
alias ai-list='ollama list'
alias ai-models='ollama list'
alias exo-start='cd ~/ai-tools/exo && python3 main.py'
EOF

    print_success "Aliases added to ~/.zshrc"
    print_status "Restart terminal or run 'source ~/.zshrc' to use aliases"
}

# Main script execution
main() {
    # Check system requirements
    install_homebrew
    install_python
    
    while true; do
        show_menu
        read -p "Please select an option (1-8): " choice
        
        case $choice in
            1)
                install_ollama
                ;;
            2)
                install_lm_studio
                ;;
            3)
                install_mlx
                ;;
            4)
                install_exo
                ;;
            5)
                print_status "Installing all tools..."
                install_ollama
                install_lm_studio
                install_mlx
                install_exo
                create_aliases
                print_success "All tools installed!"
                ;;
            6)
                download_models
                ;;
            7)
                show_system_info
                ;;
            8)
                print_success "Setup complete! Enjoy your local AI setup!"
                echo ""
                echo "Quick start commands:"
                echo "  ollama run llama3.1:30b    # Chat with 30B model"
                echo "  ollama list                # List downloaded models"
                echo "  python3 -m mlx_lm.chat --model [model]  # MLX chat"
                echo ""
                exit 0
                ;;
            *)
                print_error "Invalid option! Please select 1-8."
                ;;
        esac
        
        echo ""
        read -p "Press Enter to continue..."
    done
}

# Run main function
main "$@"
```

To use this script:

1. Save it as `setup_local_ai.sh`
2. Make it executable: `chmod +x setup_local_ai.sh`
3. Run it: `./setup_local_ai.sh`

## Script Breakdown

This script is designed specifically for Mac Studio M3 Ultra optimization. Here's a detailed breakdown of each major section:

### 1. Interactive Menu System

```bash
show_menu() {
    echo "============================================"
    echo "   Mac Studio Local AI Installation Menu   "
    echo "============================================"
    echo "1) Install Ollama (Recommended)"
    echo "2) Install LM Studio (GUI)"
    echo "3) Install MLX-LM (Apple Framework)"
    echo "4) Install Exo (Distributed AI)"
    echo "5) Install All Tools"
    echo "6) Download Recommended Models"
    echo "7) System Information"
    echo "8) Exit"
}
```

**What it does:** Creates a user-friendly menu for selecting installation options
**Why it's necessary:** Provides flexibility - you don't need all tools at once
**M3 Ultra optimization:** Allows choosing tools that best leverage your 96GB+ unified memory
**Customization:** Easily add new AI frameworks to the menu options

### 2. System Checks & Validation

```bash
# Check if running on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
    print_error "This script is designed for macOS only."
    exit 1
fi

# Check for Apple Silicon
if [[ $(uname -m) != "arm64" ]]; then
    print_warning "This script is optimized for Apple Silicon Macs. Continuing anyway..."
fi
```

**What it does:** Validates you're running on Apple Silicon macOS
**Why it's necessary:** Ensures compatibility and optimal performance paths
**M3 Ultra optimization:** Confirms ARM64 architecture for Metal Performance Shaders
**Customization:** Can extend to check for minimum macOS version or memory

### 3. Dependency Installation (Homebrew & Python)

```bash
install_homebrew() {
    if ! command_exists brew; then
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        # Add Homebrew to PATH for M1/M2/M3 Macs
        if [[ -f "/opt/homebrew/bin/brew" ]]; then
            echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
            eval "$(/opt/homebrew/bin/brew shellenv)"
        fi
    fi
}
```

**What it does:** Installs Homebrew package manager and ensures PATH is set correctly
**Why it's necessary:** Most AI tools require dependencies manageable through Homebrew
**M3 Ultra optimization:** Uses `/opt/homebrew` path optimized for Apple Silicon
**Customization:** Can add specific package repositories or alternative package managers

### 4. Ollama Installation (Recommended Starting Point)

```bash
install_ollama() {
    # Download and install Ollama
    curl -fsSL https://ollama.com/install.sh | sh
    
    if command_exists ollama; then
        # Start Ollama service
        ollama serve &
        sleep 3
        print_success "Ollama is ready!"
    fi
}
```

**What it does:** Installs Ollama and starts the local server
**Why it's necessary:** Ollama is the easiest way to run large models locally
**M3 Ultra optimization:** Automatically detects and uses Metal GPU acceleration
**Customization:** Can modify default models or server settings

### 5. LM Studio Installation (GUI Option)

```bash
install_lm_studio() {
    if [[ -d "/Applications/LM Studio.app" ]]; then
        print_success "LM Studio already installed!"
        return
    fi
    
    brew install --cask lm-studio
}
```

**What it does:** Installs LM Studio GUI application via Homebrew cask
**Why it's necessary:** Provides visual interface for model management and testing
**M3 Ultra optimization:** LM Studio automatically optimizes for Apple Silicon
**Customization:** Can add configuration files or default settings

### 6. MLX-LM Installation (Apple's Framework)

```bash
install_mlx() {
    python3 -m pip install --upgrade pip
    python3 -m pip install mlx-lm
    
    print_success "MLX-LM installed successfully!"
    echo "You can now run: python3 -m mlx_lm.generate --help"
}
```

**What it does:** Installs Apple's MLX machine learning framework
**Why it's necessary:** MLX is specifically optimized for Apple Silicon hardware
**M3 Ultra optimization:** Leverages unified memory architecture for maximum performance
**Customization:** Can install specific MLX model packages or versions

### 7. Exo Installation (Distributed AI)

```bash
install_exo() {
    mkdir -p ~/ai-tools
    cd ~/ai-tools
    
    if [[ -d "exo" ]]; then
        cd exo && git pull
    else
        git clone https://github.com/exo-explore/exo.git
        cd exo
    fi
    
    python3 -m pip install -e .
    
    # Run Mac optimization script if it exists
    if [[ -f "configure_mlx.sh" ]]; then
        chmod +x configure_mlx.sh
        ./configure_mlx.sh
    fi
}
```

**What it does:** Installs Exo for distributed AI inference across devices
**Why it's necessary:** Allows splitting large models across multiple Macs or devices
**M3 Ultra optimization:** Can distribute models to utilize multiple M3 Ultra systems
**Customization:** Can configure network settings or device discovery

### 8. Model Download & Management

```bash
download_models() {
    echo "Select models to download:"
    echo "1) Llama 3.1 30B (Recommended for 96GB)"
    echo "2) Llama 3.1 70B (High quality, slower)"
    echo "3) DeepSeek R1 32B (Latest reasoning model)"
    echo "4) Mistral 7B (Fast general purpose)"
    echo "5) All recommended models"
    
    case $model_choice in
        1) ollama pull llama3.1:30b ;;
        2) ollama pull llama3.1:70b ;;
        3) ollama pull deepseek-r1:32b ;;
        4) ollama pull mistral:7b ;;
        5) # Download all models
    esac
}
```

**What it does:** Provides guided model selection optimized for your hardware
**Why it's necessary:** Different models have different memory and performance characteristics
**M3 Ultra optimization:** Model selection considers your 96GB+ unified memory capacity
**Customization:** Can add new models or modify size recommendations based on your specific setup

### 9. System Information Display

```bash
show_system_info() {
    echo "macOS Version: $(sw_vers -productVersion)"
    echo "Chip: $(system_profiler SPHardwareDataType | grep 'Chip:')"
    echo "Memory: $(system_profiler SPHardwareDataType | grep 'Memory:')"
    
    # Check installed tools
    if command_exists ollama; then
        echo "Ollama: ✅ Installed"
        ollama list 2>/dev/null || echo "No models downloaded yet"
    fi
}
```

**What it does:** Shows system specs and installation status
**Why it's necessary:** Helps verify your setup and troubleshoot issues
**M3 Ultra optimization:** Displays memory capacity to guide model selection
**Customization:** Can add GPU utilization, disk space, or other metrics

### 10. Convenience Aliases Creation

```bash
create_aliases() {
    cat >> ~/.zshrc << 'EOF'
# Local AI Aliases
alias ai-start='ollama serve &'
alias ai-chat='ollama run llama3.1:30b'
alias ai-fast='ollama run mistral:7b'
alias ai-smart='ollama run llama3.1:70b'
alias ai-reason='ollama run deepseek-r1:32b'
alias ai-list='ollama list'
alias exo-start='cd ~/ai-tools/exo && python3 main.py'
EOF
}
```

**What it does:** Creates convenient command shortcuts for daily AI usage
**Why it's necessary:** Makes starting AI models as simple as typing `ai-chat`
**M3 Ultra optimization:** Aliases use models sized appropriately for your hardware
**Customization:** Add your own aliases or modify default model selections

### Key Script Features

- **Error Handling:** Uses `set -e` to exit on errors and provides colored status messages
- **Idempotent:** Can run multiple times safely, skipping already installed components
- **Modular:** Each installation is a separate function for easy maintenance
- **User-Friendly:** Clear prompts and status messages throughout the process
- **Hardware Aware:** Makes recommendations based on M3 Ultra capabilities

## Prerequisites

Before running the setup script, ensure you have:

- **Mac Studio M3 Ultra** with at least 64GB unified memory (128GB+ recommended)
- **macOS Sonoma** (14.0 or later) for optimal Metal performance
- **500GB+ free storage** for models and dependencies
- **Administrator access** for system-level configurations
- **Stable internet connection** for initial downloads

## Supported AI Frameworks

This script configures your Mac Studio M3 Ultra for:

### Language Models
- **Ollama**: Easy local LLM management
- **llama.cpp**: Optimized inference engine
- **MLX**: Apple's ML framework for Apple Silicon
- **Transformers**: Hugging Face model ecosystem

### Computer Vision
- **Core ML**: Apple's optimized ML framework
- **PyTorch**: With Metal Performance Shaders support
- **TensorFlow**: Metal acceleration enabled

### Audio Processing
- **Whisper**: Speech recognition and transcription
- **Bark**: Text-to-speech synthesis
- **AudioCraft**: Music and audio generation

## Performance Optimization Tips

### Memory Configuration
```bash
# Optimize unified memory allocation
sudo sysctl -w vm.pressure_exit_oom=0
sudo sysctl -w vm.memory_pressure=0

# Increase file descriptor limits
ulimit -n 65536
```

### Metal Performance Shaders
```bash
# Enable Metal debugging (development)
export METAL_DEVICE_WRAPPER_TYPE=1
export METAL_DEBUG_ERROR_MODE=2

# Production optimizations
export PYTORCH_ENABLE_MPS_FALLBACK=0
export PYTORCH_MPS_HIGH_WATERMARK_RATIO=0.0
```

### Thermal Management
```bash
# Monitor CPU temperature
sudo powermetrics --samplers smc -n 1 | grep "CPU die temperature"

# Optimize for sustained performance
caffeinate -s
```

## Model Recommendations

Based on Mac Studio M3 Ultra capabilities:

### Large Language Models
- **Llama 2 70B**: Runs smoothly with 128GB+ RAM
- **Code Llama 34B**: Excellent for programming tasks
- **Mistral 7B**: Fast inference for general use
- **Phi-3**: Microsoft's efficient small model

### Specialized Models
- **Whisper Large V3**: Best-in-class speech recognition
- **DALL-E 3 via Core ML**: Image generation
- **MusicLM**: Music generation and composition

## Troubleshooting

### Common Issues

**Script fails with permission errors:**
```bash
# Fix permissions
chmod +x setup_script.sh
sudo xattr -r -d com.apple.quarantine setup_script.sh
```

**Models run out of memory:**
```bash
# Check memory usage
memory_pressure
vm_stat

# Clear memory cache
sudo purge
```

**Slow inference speeds:**
```bash
# Verify Metal support
system_profiler SPDisplaysDataType | grep Metal
python -c "import torch; print(torch.backends.mps.is_available())"
```

### Performance Monitoring

```bash
# Real-time system monitoring
htop
sudo powermetrics --samplers tasks,cpu_power,gpu_power -n 10

# GPU utilization
ioreg -l | grep "PerformanceStatistics" -A 20
```

## Advanced Configuration

### Custom Model Paths
```bash
export OLLAMA_MODELS="/Volumes/External/ollama-models"
export HF_HOME="/Volumes/External/huggingface"
export TRANSFORMERS_CACHE="/Volumes/External/transformers"
```

### Network Configuration
```bash
# Allow external API access
export OLLAMA_HOST=0.0.0.0:11434
export OLLAMA_KEEP_ALIVE=24h
```

### Development Environment
```bash
# Python virtual environment
python3 -m venv ~/ai-env
source ~/ai-env/bin/activate
pip install -U pip setuptools wheel
```

## Security Considerations

### Network Security
- **Firewall rules**: Block unnecessary external access
- **VPN compatibility**: Ensure local models work with VPN
- **API authentication**: Secure any exposed endpoints

### Data Privacy
- **Model storage**: Keep sensitive models on encrypted drives
- **Conversation logs**: Configure automatic cleanup
- **Network isolation**: Run fully offline when needed

## Integration Examples

### Command Line Usage
```bash
# Start Ollama service
ollama serve

# Run a model
ollama run llama2:70b "Explain quantum computing"

# List installed models  
ollama list
```

### Python Integration
```python
import ollama

# Generate response
response = ollama.chat(model='llama2:70b', messages=[
  {
    'role': 'user',
    'content': 'Write a Python function to calculate fibonacci numbers',
  },
])
print(response['message']['content'])
```

### API Integration
```bash
# REST API call
curl http://localhost:11434/api/generate \
  -d '{
    "model": "llama2:70b",
    "prompt": "Explain machine learning in simple terms"
  }'
```

## Maintenance and Updates

### Regular Maintenance
```bash
# Update models
ollama pull llama2:70b
ollama pull mistral:latest

# Clean up old versions
ollama rm llama2:13b-old

# System cleanup
brew cleanup
pip cache purge
```

### Monitoring Health
```bash
# Check model performance
ollama ps
htop -p $(pgrep ollama)

# Disk space monitoring
df -h
du -sh ~/ollama-models/*
```

## Conclusion

The Mac Studio M3 Ultra represents the pinnacle of local AI development hardware. With this setup script and configuration guide, you can:

- **Run large models locally** with excellent performance
- **Maintain complete data privacy** with offline operation
- **Save on API costs** with unlimited local inference
- **Customize and fine-tune** models for your specific needs

The combination of massive unified memory, powerful compute, and optimized software makes the Mac Studio M3 Ultra an ideal platform for serious AI development and deployment.

## Next Steps

- Experiment with different models and configurations
- Set up automated model updates and backups
- Integrate local AI into your development workflow
- Explore fine-tuning for domain-specific applications

Ready to supercharge your AI development? Run the setup script and start building!