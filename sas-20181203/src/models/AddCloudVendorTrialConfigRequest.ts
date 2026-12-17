// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddCloudVendorTrialConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the AccessKey.
   * 
   * > You can call [DescribeCloudVendorAccountAKList](~~DescribeCloudVendorAccountAKList~~) to retrieve the AuthId.
   * > -
   * 
   * This parameter is required.
   * 
   * @example
   * 2363
   */
  authId?: number;
  /**
   * @remarks
   * The multi-cloud configuration information:
   * - *AWS*: Specify the sqsQueueName and sqsRegion parameters.
   * - *Tencent*: Specify the kafkaUserName, kafkaBootstrapServers, and kafkaTopic parameters.
   * 
   * This parameter is required.
   * 
   * @example
   * {\"sqsRegion\":\"us-west-2\",\"sqsQueueName\":\"****\"}
   */
  authInfo?: string;
  /**
   * @remarks
   * The cloud asset vendor. Valid values:
   * 
   * - **Tencent**: Tencent Cloud
   * - **HUAWEICLOUD**: Huawei Cloud
   * - **Azure**: Azure
   * - **AWS**: AWS
   * - **VOLCENGINE**: Volcengine
   * - **google**: Google Cloud
   * - **CHAITIN**: Chaitin Tech
   * - **FORTINET**: Fortinet
   * - **THREATBOOK**: ThreatBook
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
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authId: 'number',
      authInfo: 'string',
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

