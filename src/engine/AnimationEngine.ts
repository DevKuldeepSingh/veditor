import { Block, Sprite, Position } from '../types';

export class AnimationEngine {
  private isRunning = false;
  private updateSpriteCallback: (spriteId: string, updates: Partial<Sprite>) => void;
  private checkCollisionCallback: (sprite: Sprite) => void;

  constructor(
    updateSprite: (spriteId: string, updates: Partial<Sprite>) => void,
    checkCollision: (sprite: Sprite) => void
  ) {
    this.updateSpriteCallback = updateSprite;
    this.checkCollisionCallback = checkCollision;
  }

  async executeAll(sprites: Sprite[]) {
    this.isRunning = true;

    // Execute all sprites in parallel
    const promises = sprites.map(sprite => this.executeSprite(sprite));
    await Promise.all(promises);

    this.isRunning = false;
  }

  stop() {
    this.isRunning = false;
  }

  private async executeSprite(sprite: Sprite) {
    const blocks = sprite.scriptChain;

    for (let i = 0; i < blocks.length; i++) {
      if (!this.isRunning) break;

      await this.executeBlock(sprite, blocks[i]);

      // Check collision after each block
      this.checkCollisionCallback(sprite);
    }
  }

  private async executeBlock(sprite: Sprite, block: Block): Promise<void> {
    switch (block.type) {
      case 'MOVE':
        await this.animateMove(sprite, block.inputs[0].value);
        break;

      case 'TURN_CLOCKWISE':
        await this.animateTurn(sprite, block.inputs[0].value);
        break;

      case 'TURN_COUNTER_CLOCKWISE':
        await this.animateTurn(sprite, -block.inputs[0].value);
        break;

      case 'GOTO_XY':
        await this.animateGoTo(sprite, block.inputs[0].value, block.inputs[1].value);
        break;

      case 'SAY':
        await this.showSpeechBubble(sprite, block.inputs[0].value, 0);
        break;

      case 'SAY_FOR_SECONDS':
        await this.showSpeechBubble(sprite, block.inputs[0].value, block.inputs[1].value);
        break;

      case 'THINK':
        await this.showThoughtBubble(sprite, block.inputs[0].value, 0);
        break;

      case 'THINK_FOR_SECONDS':
        await this.showThoughtBubble(sprite, block.inputs[0].value, block.inputs[1].value);
        break;

      case 'REPEAT':
        const times = block.inputs[0].value;
        for (let i = 0; i < times; i++) {
          if (!this.isRunning) break;
          if (block.children) {
            for (const childBlock of block.children) {
              await this.executeBlock(sprite, childBlock);
            }
          }
        }
        break;
    }
  }

  private async animateMove(sprite: Sprite, steps: number): Promise<void> {
    return new Promise((resolve) => {
      // Calculate new position based on sprite rotation
      const radians = (sprite.rotation * Math.PI) / 180;
      const deltaX = steps * Math.cos(radians);
      const deltaY = steps * Math.sin(radians);

      const newPosition: Position = {
        x: sprite.position.x + deltaX,
        y: sprite.position.y + deltaY,
      };

      // Update sprite position
      this.updateSpriteCallback(sprite.id, { position: newPosition });

      // Simulate animation duration
      setTimeout(resolve, 500);
    });
  }

  private async animateTurn(sprite: Sprite, degrees: number): Promise<void> {
    return new Promise((resolve) => {
      const newRotation = sprite.rotation + degrees;

      this.updateSpriteCallback(sprite.id, { rotation: newRotation });

      setTimeout(resolve, 300);
    });
  }

  private async animateGoTo(sprite: Sprite, x: number, y: number): Promise<void> {
    return new Promise((resolve) => {
      const newPosition: Position = { x, y };

      this.updateSpriteCallback(sprite.id, { position: newPosition });

      setTimeout(resolve, 500);
    });
  }

  private async showSpeechBubble(sprite: Sprite, text: string, seconds: number): Promise<void> {
    return new Promise((resolve) => {
      // Show speech bubble
      this.updateSpriteCallback(sprite.id, {
        // Add speech bubble data to sprite state
        // This will be rendered by SpriteRenderer
      });

      if (seconds > 0) {
        setTimeout(() => {
          // Hide speech bubble
          this.updateSpriteCallback(sprite.id, {});
          resolve();
        }, seconds * 1000);
      } else {
        resolve();
      }
    });
  }

  private async showThoughtBubble(sprite: Sprite, text: string, seconds: number): Promise<void> {
    return new Promise((resolve) => {
      // Show thought bubble
      this.updateSpriteCallback(sprite.id, {});

      if (seconds > 0) {
        setTimeout(() => {
          // Hide thought bubble
          this.updateSpriteCallback(sprite.id, {});
          resolve();
        }, seconds * 1000);
      } else {
        resolve();
      }
    });
  }
}
