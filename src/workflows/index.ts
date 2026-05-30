import { proxyActivities } from '@temporalio/workflow';
import {
  Workflow,
  Execute,
  Signal,
  Query,
  TemporalWorkflow,
  createWorkflow,
} from 'nest-temporal-host/workflow';
import type { GreetingActivity } from '../activities';

const { greet } = proxyActivities<GreetingActivity>({
  startToCloseTimeout: '1 minute',
});

@Workflow()
export class ExampleWorkflow extends TemporalWorkflow {
  private approvedBy = '';

  @Execute()
  async run(name: string): Promise<string> {
    await this.waitUntil(() => this.approvedBy !== '', '30 seconds');
    return await greet(`${name}, approved by ${this.approvedBy}`);
  }

  @Signal('approve')
  onApprove(by: string): void {
    this.approvedBy = by;
  }

  @Query('status')
  getStatus(): string {
    return this.approvedBy ? `approved by ${this.approvedBy}` : 'pending';
  }
}

export const example = createWorkflow(ExampleWorkflow);
