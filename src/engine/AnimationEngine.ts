import { Block, Sprite, Position, SpriteBubble } from '../types';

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
      // Scratch directions use 90 degrees for right and 0 degrees for up.
      const radians = (sprite.rotation * Math.PI) / 180;
      const deltaX = steps * Math.sin(radians);
      const deltaY = steps * Math.cos(radians);

      const newPosition: Position = {
        x: this.roundCoordinate(sprite.position.x + deltaX),
        y: this.roundCoordinate(sprite.position.y + deltaY),
      };

      this.applySpriteUpdates(sprite, { position: newPosition });

      setTimeout(resolve, 500);
    });
  }

  private async animateTurn(sprite: Sprite, degrees: number): Promise<void> {
    return new Promise((resolve) => {
      const newRotation = sprite.rotation + degrees;

      this.applySpriteUpdates(sprite, { rotation: newRotation });

      setTimeout(resolve, 300);
    });
  }

  private async animateGoTo(sprite: Sprite, x: number, y: number): Promise<void> {
    return new Promise((resolve) => {
      const newPosition: Position = { x, y };

      this.applySpriteUpdates(sprite, { position: newPosition });

      setTimeout(resolve, 500);
    });
  }

  private applySpriteUpdates(sprite: Sprite, updates: Partial<Sprite>): void {
    this.updateSpriteCallback(sprite.id, updates);
    Object.assign(sprite, updates);
  }

  private roundCoordinate(value: number): number {
    const rounded = Number(value.toFixed(10));
    return Object.is(rounded, -0) ? 0 : rounded;
  }

  private async showSpeechBubble(sprite: Sprite, text: string, seconds: number): Promise<void> {
    await this.showBubble(sprite, { type: 'say', text }, seconds);
  }

  private async showThoughtBubble(sprite: Sprite, text: string, seconds: number): Promise<void> {
    await this.showBubble(sprite, { type: 'think', text }, seconds);
  }

  private async showBubble(sprite: Sprite, bubble: SpriteBubble, seconds: number): Promise<void> {
    this.applySpriteUpdates(sprite, { speechBubble: bubble });

    if (seconds <= 0) return;

    await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
    if (sprite.speechBubble === bubble) {
      this.applySpriteUpdates(sprite, { speechBubble: null });
    }
  }
}
