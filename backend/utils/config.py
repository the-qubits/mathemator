import os
from typing import Dict, Any
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Config:
    """Configuration management for the application"""
    
    def __init__(self):
        self.config = {
            'openai_api_key': os.environ.get('OPENAI_API_KEY'),
            'secret_key': os.environ.get('SECRET_KEY', 'your-secret-key-here'),
            'manim_quality': os.environ.get('MANIM_QUALITY', 'medium_quality'),
            'max_animation_duration': float(os.environ.get('MAX_ANIMATION_DURATION', '30')),
            'debug': os.environ.get('DEBUG', 'False').lower() == 'true',
            'host': os.environ.get('HOST', '0.0.0.0'),
            'port': int(os.environ.get('PORT', '5000')),
            'cors_origins': os.environ.get('CORS_ORIGINS', '*').split(','),
            'max_file_size': int(os.environ.get('MAX_FILE_SIZE', '16777216')),  # 16MB
            'animations_dir': os.environ.get('ANIMATIONS_DIR', 'animations'),
            'temp_dir': os.environ.get('TEMP_DIR', '/tmp'),
            'redis_url': os.environ.get('REDIS_URL', 'redis://localhost:6379'),
            'celery_broker_url': os.environ.get('CELERY_BROKER_URL', 'redis://localhost:6379/0'),
            'celery_result_backend': os.environ.get('CELERY_RESULT_BACKEND', 'redis://localhost:6379/0')
        }
    
    def get(self, key: str, default: Any = None) -> Any:
        """Get a configuration value"""
        return self.config.get(key, default)
    
    def set(self, key: str, value: Any) -> None:
        """Set a configuration value"""
        self.config[key] = value
    
    def get_all(self) -> Dict[str, Any]:
        """Get all configuration values"""
        return self.config.copy()
    
    def validate(self) -> bool:
        """Validate required configuration values"""
        required_keys = ['openai_api_key']
        missing_keys = [key for key in required_keys if not self.get(key)]
        
        if missing_keys:
            print(f"Missing required configuration: {missing_keys}")
            return False
        
        return True
    
    def get_manim_quality_flag(self) -> str:
        """Get Manim quality flag from configuration"""
        quality = self.get('manim_quality', 'medium_quality')
        quality_map = {
            'low_quality': '-pql',
            'medium_quality': '-pqm',
            'production': '-pqh'
        }
        return quality_map.get(quality, '-pqm')
    
    def get_cors_config(self) -> Dict[str, Any]:
        """Get CORS configuration"""
        return {
            'resources': {r"/*": {"origins": self.get('cors_origins')}},
            'supports_credentials': True
        }
