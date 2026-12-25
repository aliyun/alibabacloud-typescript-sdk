// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyCloudVendorTrialConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the ActionTrail configuration to be modified.
   * > You can query the ID by calling [DescribeCloudVendorAccountAKList](~~DescribeCloudVendorAccountAKList~~).
   * 
   * This parameter is required.
   * 
   * @example
   * 23**
   */
  authId?: number;
  /**
   * @remarks
   * The multi-cloud configuration information. Specify the following parameters based on the vendor:
   * - AWS: sqsQueueName and sqsRegion
   * - Tencent: kafkaUserName, kafkaBootstrapServers, and kafkaTopic
   * 
   * @example
   * {\"sqsRegion\":\"us-west-2\",\"sqsQueueName\":\"****\"}
   */
  authInfo?: string;
  /**
   * @remarks
   * Specifies whether to delete the ActionTrail configuration. Valid values:
   * - true: Deletes the configuration.
   * - false: Does not delete the configuration.
   * 
   * @example
   * true
   */
  deleteTrail?: boolean;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The cloud asset vendor. Valid values:
   * 
   * - **Tencent**: Tencent Cloud
   * - **AWS**: AWS
   * 
   * This parameter is required.
   * 
   * @example
   * Tencent
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      authId: 'AuthId',
      authInfo: 'AuthInfo',
      deleteTrail: 'DeleteTrail',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authId: 'number',
      authInfo: 'string',
      deleteTrail: 'boolean',
      resourceDirectoryAccountId: 'number',
      vendor: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

