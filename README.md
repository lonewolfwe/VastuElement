# Vastu Element

**Vastu Element** is a professional Vastu Shastra consultation application designed to generate comprehensive, AI-powered Vastu reports. It streamlines the consultation process from layout mapping to remedy prescription and final report generation.

![Vastu Element](https://via.placeholder.com/1200x400?text=Vastu+Element+screenshot+placeholder)

## Features

- **Interactive Layout Editor**: Upload and scale property layouts, place the Vastu Compass, and align directions accurately.
- **Detailed Questionnaire**: Capture property details including facing direction, room locations (Kitchen, Master Bedroom, etc.), and structural specifics.
- **AI-Powered Analysis**: Utilizes Google Gemini AI to analyze Vastu compliance, identify defects, and suggest remedies.
- **Remedy Management**: Select and toggle specific remedies for identified defects (e.g., color therapy, element balancing).
- **Professional Reports**: Generate high-quality, branded PDF reports with layout visuals, defect analysis, and actionable remedies.
- **Consultant Profile**: Customizable consultant profiles for branding reports.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **AI Integration**: Google Gemini API (@google/genai)
- **PDF Generation**: html2canvas, jspdf
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- A Google Gemini API Key

### Installation

1. **Clone the repository** (or download the source):
   ```bash
   git clone <repository-url>
   cd vastu-element
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   > **Note**: If you encounter build errors related to `@vitejs/plugin-react`, try running `npm install --save-dev @vitejs/plugin-react`.

3. **Environment Setup**:
   - Create a `.env.local` file in the root directory.
   - Add your Gemini API Key:
     ```env
     VITE_GEMINI_API_KEY=your_api_key_here
     ```
   *(Note: Check `services/gemini.ts` to confirm the exact environment variable name used, currently it might be hardcoded or using a specific key like `VITE_GOOGLE_API_KEY` - ensure to update this based on your codebase configuration)*.

### Running the App

Start the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

Build the application for deployment:
```bash
npm run build
```
The output will be in the `dist` folder.

## Usage Guide

1. **Layout**: Upload the floor plan and align the compass.
2. **Details**: Fill in the location of key rooms and elements.
3. **Analysis**: Let the AI identify defects.
4. **Remedies**: Review and select appropriate remedies for the client.
5. **Report**: Preview and download the final PDF report.

## License

Private - Vastu Element
