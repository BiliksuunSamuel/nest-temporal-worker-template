import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TemporalHostModule } from 'nest-temporal-host';
import configuration from './configuration';
import { GreetingActivity } from './activities';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [configuration],
    }),
    TemporalHostModule.forRoot({
      connection: { address: configuration().temporalUrl },
      namespace: 'default',
      workers: [
        {
          taskQueue: 'hello-world',
          workflowsPath: require.resolve('./workflows'),
          activities: [GreetingActivity],
        },
      ],
    }),
  ],
})
export class AppModule {}
