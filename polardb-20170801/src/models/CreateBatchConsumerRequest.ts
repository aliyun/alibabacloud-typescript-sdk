// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBatchConsumerRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the value on the client side. The value must be unique across different requests, case-sensitive, and up to 64 ASCII characters in length.
   * 
   * @example
   * 6000170000591aed949d0f5********************
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the consumer group. The default auto-selection logic is currently inactive. You must call DescribeConsumerGroups by specifying GwClusterId and RegionId to obtain the ID and explicitly pass it in the request.
   * 
   * @example
   * cg-xxxxxx
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The number of user API keys.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The redemption credential. The standard path does not support omitting this parameter. You must first call CreateGwConsumerOrder to obtain a CreditToken and then pass it in the request.
   * 
   * @example
   * "9"
   */
  creditToken?: string;
  /**
   * @remarks
   * The description prefix of the consumer.
   * 
   * @example
   * myapp
   */
  description?: string;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pg-xxxxxxxx
   */
  gwClusterId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      consumerGroupId: 'ConsumerGroupId',
      count: 'Count',
      creditToken: 'CreditToken',
      description: 'Description',
      gwClusterId: 'GwClusterId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      consumerGroupId: 'string',
      count: 'number',
      creditToken: 'string',
      description: 'string',
      gwClusterId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

