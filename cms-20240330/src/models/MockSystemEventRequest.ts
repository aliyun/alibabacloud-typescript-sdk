// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MockSystemEventRequest extends $dara.Model {
  /**
   * @remarks
   * The system event to simulate, passed as a JSON object text. Specify non-empty strings for `product` (the product code), `name` (the system event name, such as `Instance:StateChange`), and `resourceId` (the associated resource identifier), and provide a non-null `content` (event details) based on the selected event. `regionId` specifies the region ID associated with the event, and `instanceName` specifies the name of the associated instance.
   * 
   * @example
   * {"product":"ECS","name":"Instance:StateChange","resourceId":"acs:ecs:cn-hangzhou:1234567890123456:instance/i-bp1a2b3c4d5e6f7g8h9","regionId":"cn-hangzhou","instanceName":"demo-instance","content":{"resourceId":"i-bp1a2b3c4d5e6f7g8h9","instanceName":"demo-instance","state":"Stopped"}}
   */
  body?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

