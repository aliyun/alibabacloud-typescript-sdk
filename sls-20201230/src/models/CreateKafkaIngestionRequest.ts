// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { KafkaIngestionConfiguration } from "./KafkaIngestionConfiguration";
import { Schedule } from "./Schedule";


export class CreateKafkaIngestionRequest extends $dara.Model {
  /**
   * @remarks
   * The detailed configuration of the Kafka import task.
   * 
   * This parameter is required.
   */
  configuration?: KafkaIngestionConfiguration;
  /**
   * @remarks
   * The description of the Kafka import task.
   * 
   * @example
   * description
   */
  description?: string;
  /**
   * @remarks
   * The display name.
   * 
   * This parameter is required.
   * 
   * @example
   * displayname
   */
  displayName?: string;
  /**
   * @remarks
   * The name of the Kafka import task.
   * 
   * This parameter is required.
   * 
   * @example
   * ingest-kafka-123455
   */
  name?: string;
  /**
   * @remarks
   * The scheduling structure.
   */
  schedule?: Schedule;
  static names(): { [key: string]: string } {
    return {
      configuration: 'configuration',
      description: 'description',
      displayName: 'displayName',
      name: 'name',
      schedule: 'schedule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuration: KafkaIngestionConfiguration,
      description: 'string',
      displayName: 'string',
      name: 'string',
      schedule: Schedule,
    };
  }

  validate() {
    if(this.configuration && typeof (this.configuration as any).validate === 'function') {
      (this.configuration as any).validate();
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

