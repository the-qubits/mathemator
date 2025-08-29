from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from flask_socketio import SocketIO, emit
import os
import json
import subprocess
import tempfile
import uuid
from pathlib import Path
import logging
from datetime import datetime
import threading
import queue

# Import custom modules
from backend.ai.prompt_processor import PromptProcessor
from backend.animation.manim_generator import ManimGenerator
from backend.utils.config import Config
from backend.utils.logger import setup_logger

# Setup logging
logger = setup_logger()

# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'your-secret-key-here')
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Enable CORS
CORS(app, resources={r"/*": {"origins": "*"}})

# Initialize SocketIO for real-time updates
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='threading')

# Initialize components
config = Config()
prompt_processor = PromptProcessor()
manim_generator = ManimGenerator()

# Global queue for animation tasks
animation_queue = queue.Queue()
active_animations = {}

@app.route('/')
def index():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Mathemator Animation Generator',
        'version': '1.0.0',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/generate', methods=['POST'])
def generate_animation():
    """Generate animation from text prompt"""
    try:
        data = request.get_json()
        
        if not data or 'prompt' not in data:
            return jsonify({'error': 'Prompt is required'}), 400
        
        prompt = data['prompt']
        quality = data.get('quality', 'medium_quality')
        duration = data.get('duration', 10)
        
        # Generate unique ID for this animation
        animation_id = str(uuid.uuid4())
        
        # Process the prompt with AI
        logger.info(f"Processing prompt: {prompt}")
        processed_prompt = prompt_processor.process(prompt)
        
        # Add to animation queue
        animation_task = {
            'id': animation_id,
            'prompt': prompt,
            'processed_prompt': processed_prompt,
            'quality': quality,
            'duration': duration,
            'status': 'queued',
            'timestamp': datetime.now().isoformat()
        }
        
        animation_queue.put(animation_task)
        active_animations[animation_id] = animation_task
        
        # Start background processing
        threading.Thread(
            target=process_animation,
            args=(animation_id,),
            daemon=True
        ).start()
        
        return jsonify({
            'animation_id': animation_id,
            'status': 'queued',
            'message': 'Animation generation started'
        })
        
    except Exception as e:
        logger.error(f"Error generating animation: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/status/<animation_id>')
def get_animation_status(animation_id):
    """Get the status of an animation"""
    if animation_id not in active_animations:
        return jsonify({'error': 'Animation not found'}), 404
    
    animation = active_animations[animation_id]
    return jsonify(animation)

@app.route('/api/download/<animation_id>')
def download_animation(animation_id):
    """Download the generated animation"""
    if animation_id not in active_animations:
        return jsonify({'error': 'Animation not found'}), 404
    
    animation = active_animations[animation_id]
    
    if animation['status'] != 'completed':
        return jsonify({'error': 'Animation not ready'}), 400
    
    file_path = animation.get('file_path')
    if not file_path or not os.path.exists(file_path):
        return jsonify({'error': 'Animation file not found'}), 404
    
    return send_file(
        file_path,
        as_attachment=True,
        download_name=f"animation_{animation_id}.mp4"
    )

@app.route('/api/animations')
def list_animations():
    """List all animations"""
    animations = list(active_animations.values())
    return jsonify(animations)

def process_animation(animation_id):
    """Process animation in background thread"""
    try:
        animation = active_animations[animation_id]
        animation['status'] = 'processing'
        
        # Emit status update
        socketio.emit('animation_update', {
            'id': animation_id,
            'status': 'processing',
            'message': 'Generating animation...'
        })
        
        # Generate Manim code
        manim_code = manim_generator.generate_code(
            animation['processed_prompt'],
            animation['quality'],
            animation['duration']
        )
        
        # Create temporary directory for animation
        with tempfile.TemporaryDirectory() as temp_dir:
            temp_path = Path(temp_dir)
            
            # Write Manim code to file
            manim_file = temp_path / "animation.py"
            with open(manim_file, 'w') as f:
                f.write(manim_code)
            
            # Generate animation
            output_path = temp_path / "animation"
            
            # Run Manim command
            cmd = [
                'manim', '-pql', str(manim_file), 'AnimationScene',
                '-o', str(output_path)
            ]
            
            if animation['quality'] == 'production':
                cmd[1] = '-pqh'
            elif animation['quality'] == 'low_quality':
                cmd[1] = '-pql'
            
            # Execute Manim
            result = subprocess.run(
                cmd,
                capture_output=True,
                text=True,
                cwd=temp_dir
            )
            
            if result.returncode != 0:
                raise Exception(f"Manim generation failed: {result.stderr}")
            
            # Find output file
            output_files = list(temp_path.glob("*.mp4"))
            if not output_files:
                raise Exception("No output file generated")
            
            output_file = output_files[0]
            
            # Copy to permanent location
            permanent_dir = Path("animations")
            permanent_dir.mkdir(exist_ok=True)
            
            permanent_file = permanent_dir / f"animation_{animation_id}.mp4"
            import shutil
            shutil.copy2(output_file, permanent_file)
            
            # Update animation status
            animation['status'] = 'completed'
            animation['file_path'] = str(permanent_file)
            animation['completed_at'] = datetime.now().isoformat()
            
            # Emit completion update
            socketio.emit('animation_update', {
                'id': animation_id,
                'status': 'completed',
                'message': 'Animation ready for download!',
                'file_path': str(permanent_file)
            })
            
            logger.info(f"Animation {animation_id} completed successfully")
            
    except Exception as e:
        logger.error(f"Error processing animation {animation_id}: {str(e)}")
        
        # Update animation status
        animation['status'] = 'failed'
        animation['error'] = str(e)
        animation['failed_at'] = datetime.now().isoformat()
        
        # Emit error update
        socketio.emit('animation_update', {
            'id': animation_id,
            'status': 'failed',
            'message': f'Animation generation failed: {str(e)}'
        })

@socketio.on('connect')
def handle_connect():
    """Handle client connection"""
    logger.info("Client connected")
    emit('connected', {'message': 'Connected to Mathemator'})

@socketio.on('disconnect')
def handle_disconnect():
    """Handle client disconnection"""
    logger.info("Client disconnected")

if __name__ == '__main__':
    # Create animations directory
    Path("animations").mkdir(exist_ok=True)
    
    # Run the application
    socketio.run(
        app,
        host='0.0.0.0',
        port=5000,
        debug=False,
        use_reloader=False,
        allow_unsafe_werkzeug=True
    )
