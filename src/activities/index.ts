import { Logger } from '@nestjs/common';
import { Activity } from 'nest-temporal-host';

@Activity()
export class GreetingActivity {
  private readonly logger = new Logger(GreetingActivity.name);
  constructor() {}
  async greet(name: string): Promise<string> {
    this.logger.log(`Greeting ${name}`);
    return `Hello, Welcome to temporal 101 ${name}!`;
  }
}
