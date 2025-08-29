import openai
import os
import json
import logging
from typing import Dict, Any, List
from dataclasses import dataclass

logger = logging.getLogger(__name__)

@dataclass
class ProcessedPrompt:
    """Structured representation of a processed prompt"""
    scene_type: str
    objects: List[str]
    animations: List[str]
    camera_movements: List[str]
    effects: List[str]
    duration: float
    quality: str
    manim_description: str

class PromptProcessor:
    """AI-powered prompt processor that understands user intent"""
    
    def __init__(self):
        openai.api_key = os.environ.get('OPENAI_API_KEY')
        
        # Common animation patterns
        self.animation_patterns = {
            'mathematical': ['derivative', 'integral', 'function', 'graph', 'equation'],
            'geometric': ['circle', 'square', 'triangle', 'cube', 'sphere'],
            'physical': ['bouncing', 'falling', 'rotating', 'moving', 'collision'],
            'abstract': ['particles', 'waves', 'fractals', 'patterns', 'chaos']
        }
        
        # Manim scene templates
        self.scene_templates = {
            'mathematical': 'mathematical_visualization',
            'geometric': 'geometric_construction',
            'physical': 'physical_simulation',
            'abstract': 'abstract_animation'
        }
    
    def process(self, prompt: str) -> ProcessedPrompt:
        """Process a natural language prompt into structured animation data"""
        try:
            # Analyze prompt with AI
            analysis = self._analyze_prompt(prompt)
            
            # Generate Manim description
            manim_description = self._generate_manim_description(analysis)
            
            # Create structured output
            processed = ProcessedPrompt(
                scene_type=analysis.get('scene_type', 'general'),
                objects=analysis.get('objects', []),
                animations=analysis.get('animations', []),
                camera_movements=analysis.get('camera_movements', []),
                effects=analysis.get('effects', []),
                duration=analysis.get('duration', 10.0),
                quality=analysis.get('quality', 'medium_quality'),
                manim_description=manim_description
            )
            
            logger.info(f"Processed prompt: {prompt} -> {processed.scene_type}")
            return processed
            
        except Exception as e:
            logger.error(f"Error processing prompt: {str(e)}")
            # Fallback to basic processing
            return self._fallback_processing(prompt)
    
    def _analyze_prompt(self, prompt: str) -> Dict[str, Any]:
        """Use AI to analyze the prompt and extract animation parameters"""
        try:
            system_prompt = """
            You are an expert animation director specializing in mathematical and scientific visualizations.
            Analyze the user's prompt and extract key animation parameters.
            
            Return a JSON object with the following structure:
            {
                "scene_type": "mathematical|geometric|physical|abstract",
                "objects": ["list", "of", "objects"],
                "animations": ["list", "of", "animations"],
                "camera_movements": ["list", "of", "camera", "movements"],
                "effects": ["list", "of", "visual", "effects"],
                "duration": 10.0,
                "quality": "low_quality|medium_quality|production"
            }
            
            Be specific and creative. For mathematical concepts, suggest appropriate visual representations.
            """
            
            response = openai.ChatCompletion.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=500
            )
            
            content = response.choices[0].message.content
            analysis = json.loads(content)
            
            return analysis
            
        except Exception as e:
            logger.warning(f"AI analysis failed, using fallback: {str(e)}")
            return self._basic_analysis(prompt)
    
    def _basic_analysis(self, prompt: str) -> Dict[str, Any]:
        """Basic prompt analysis without AI"""
        prompt_lower = prompt.lower()
        
        # Determine scene type
        scene_type = 'general'
        for pattern_type, keywords in self.animation_patterns.items():
            if any(keyword in prompt_lower for keyword in keywords):
                scene_type = pattern_type
                break
        
        # Extract basic objects and animations
        objects = []
        animations = []
        
        if 'ball' in prompt_lower or 'sphere' in prompt_lower:
            objects.append('sphere')
        if 'cube' in prompt_lower or 'box' in prompt_lower:
            objects.append('cube')
        if 'circle' in prompt_lower:
            objects.append('circle')
        if 'line' in prompt_lower or 'graph' in prompt_lower:
            objects.append('line')
        
        if 'bounce' in prompt_lower:
            animations.append('bounce')
        if 'rotate' in prompt_lower:
            animations.append('rotate')
        if 'move' in prompt_lower:
            animations.append('move')
        if 'grow' in prompt_lower or 'scale' in prompt_lower:
            animations.append('scale')
        
        return {
            'scene_type': scene_type,
            'objects': objects,
            'animations': animations,
            'camera_movements': [],
            'effects': [],
            'duration': 10.0,
            'quality': 'medium_quality'
        }
    
    def _generate_manim_description(self, analysis: Dict[str, Any]) -> str:
        """Generate a detailed Manim-compatible description"""
        scene_type = analysis.get('scene_type', 'general')
        objects = analysis.get('objects', [])
        animations = analysis.get('animations', [])
        
        description = f"Create a {scene_type} scene with "
        
        if objects:
            description += f"objects: {', '.join(objects)}. "
        
        if animations:
            description += f"Apply animations: {', '.join(animations)}. "
        
        description += "Use smooth transitions and professional visual quality."
        
        return description
    
    def _fallback_processing(self, prompt: str) -> ProcessedPrompt:
        """Fallback processing when AI analysis fails"""
        return ProcessedPrompt(
            scene_type='general',
            objects=['sphere'],
            animations=['move'],
            camera_movements=[],
            effects=[],
            duration=10.0,
            quality='medium_quality',
            manim_description=f"Create a simple animation based on: {prompt}"
        )
