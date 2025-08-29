import logging
from typing import Dict, Any, List
from backend.ai.prompt_processor import ProcessedPrompt

logger = logging.getLogger(__name__)

class ManimGenerator:
    """Generates Manim code from processed prompts"""
    
    def __init__(self):
        # Animation mappings
        self.animation_mappings = {
            'bounce': 'bounce',
            'rotate': 'Rotate',
            'move': 'MoveToTarget',
            'scale': 'Scale',
            'fade': 'FadeIn',
            'grow': 'GrowFromCenter',
            'shrink': 'ShrinkToCenter'
        }
    
    def generate_code(self, processed_prompt: ProcessedPrompt, quality: str, duration: float) -> str:
        """Generate Manim code from a processed prompt"""
        try:
            scene_type = processed_prompt.scene_type
            logger.info(f"Generating {scene_type} scene code")
            
            if scene_type == 'mathematical':
                return self._mathematical_template(processed_prompt, quality, duration)
            elif scene_type == 'geometric':
                return self._geometric_template(processed_prompt, quality, duration)
            elif scene_type == 'physical':
                return self._physical_template(processed_prompt, quality, duration)
            elif scene_type == 'abstract':
                return self._abstract_template(processed_prompt, quality, duration)
            else:
                return self._general_template(processed_prompt, quality, duration)
                
        except Exception as e:
            logger.error(f"Error generating Manim code: {str(e)}")
            return self._fallback_template(processed_prompt, quality, duration)
    
    def _mathematical_template(self, prompt: ProcessedPrompt, quality: str, duration: float) -> str:
        """Template for mathematical visualizations"""
        return '''
from manim import *
import numpy as np

class AnimationScene(Scene):
    def construct(self):
        # Mathematical visualization scene
        self.camera.background_color = "#0a0a0a"
        
        # Create coordinate system
        axes = Axes(
            x_range=[-4, 4, 1],
            y_range=[-3, 3, 1],
            x_length=8,
            y_length=6,
            axis_config={"color": "#00ff88"}
        )
        
        # Add grid
        grid = axes.add_coordinates()
        self.play(Create(axes), Create(grid))
        
        # Create mathematical objects
        graph = axes.plot(lambda x: x**2, x_range=[-3, 3], color="#ff0088")
        self.play(Create(graph))
        
        # Apply animations
        self.play(graph.animate.scale(1.2).scale(1/1.2), run_time=0.5)
        self.play(Rotate(graph, angle=PI), run_time=1)
        
        # Wait at the end
        self.wait(2)
'''
    
    def _geometric_template(self, prompt: ProcessedPrompt, quality: str, duration: float) -> str:
        """Template for geometric constructions"""
        return '''
from manim import *

class AnimationScene(Scene):
    def construct(self):
        # Geometric construction scene
        self.camera.background_color = "#0a0a0a"
        
        # Create geometric objects
        cube = Cube(side_length=1, color="#ff8800")
        self.play(Create(cube))
        
        # Apply rotations
        self.play(Rotate(cube, angle=2*PI, axis=UP), run_time=2)
        self.play(Rotate(cube, angle=2*PI, axis=RIGHT), run_time=2)
        
        # Wait at the end
        self.wait(2)
'''
    
    def _physical_template(self, prompt: ProcessedPrompt, quality: str, duration: float) -> str:
        """Template for physical simulations"""
        return '''
from manim import *
import numpy as np

class AnimationScene(Scene):
    def construct(self):
        # Physical simulation scene
        self.camera.background_color = "#0a0a0a"
        
        # Create physical objects
        ball = Sphere(radius=0.3, color="#00ff88")
        ball.move_to(UP * 2)
        self.play(Create(ball))
        
        # Bouncing animation
        for i in range(5):
            self.play(ball.animate.move_to(DOWN * 2), run_time=0.5)
            self.play(ball.animate.move_to(UP * 2), run_time=0.5)
        
        # Wait at the end
        self.wait(2)
'''
    
    def _abstract_template(self, prompt: ProcessedPrompt, quality: str, duration: float) -> str:
        """Template for abstract animations"""
        return '''
from manim import *
import numpy as np

class AnimationScene(Scene):
    def construct(self):
        # Abstract animation scene
        self.camera.background_color = "#0a0a0a"
        
        # Create particles
        particles = VGroup(*[
            Dot(radius=0.05, color="#00ff88")
            for _ in range(20)
        ])
        
        self.play(Create(particles))
        
        # Animate particles
        for particle in particles:
            self.play(particle.animate.shift(np.random.uniform(-1, 1, 3)), run_time=0.5)
        
        # Wait at the end
        self.wait(2)
'''
    
    def _general_template(self, prompt: ProcessedPrompt, quality: str, duration: float) -> str:
        """General template for any type of animation"""
        return '''
from manim import *

class AnimationScene(Scene):
    def construct(self):
        # General animation scene
        self.camera.background_color = "#0a0a0a"
        
        # Create a simple animation
        text = Text("Animation Created Successfully!", color="#00ff88")
        text.scale(0.8)
        
        self.play(Write(text))
        self.wait(1)
        
        # Create a simple shape
        shape = Circle(radius=1, color="#ff0088")
        self.play(Create(shape))
        
        # Apply some basic animations
        self.play(shape.animate.scale(1.5), run_time=1)
        self.play(shape.animate.scale(1/1.5), run_time=1)
        self.play(Rotate(shape, angle=PI), run_time=1)
        
        # Wait at the end
        self.wait(2)
'''
    
    def _fallback_template(self, prompt: ProcessedPrompt, quality: str, duration: float) -> str:
        """Fallback template when generation fails"""
        return '''
from manim import *

class AnimationScene(Scene):
    def construct(self):
        # Fallback animation scene
        self.camera.background_color = "#0a0a0a"
        
        # Create a simple animation
        circle = Circle(radius=1, color="#00ff88")
        self.play(Create(circle))
        self.play(circle.animate.scale(1.5), run_time=1)
        self.play(circle.animate.scale(1/1.5), run_time=1)
        
        self.wait(1)
'''
