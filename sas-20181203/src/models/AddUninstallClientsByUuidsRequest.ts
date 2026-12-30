// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddUninstallClientsByUuidsRequest extends $dara.Model {
  /**
   * @remarks
   * The method name. Default value: init.
   * 
   * @example
   * init
   */
  callMethod?: string;
  /**
   * @remarks
   * The feedback information.
   * 
   * @example
   * reinstall
   */
  feedback?: string;
  /**
   * @remarks
   * The region where the server is located.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
   * 
   * @example
   * 1.2.XXX.XXX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The UUIDs of the non-Alibaba Cloud servers to unbind. Separate multiple UUIDs with commas (,).
   * > Call the [DescribeCloudCenterInstances](https://help.aliyun.com/document_detail/141932.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * inet-183707ae-3bdf-4db0-b771-3e9962bf****,inet-49dceccc-4f01-469b-8411-2416ea12****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      callMethod: 'CallMethod',
      feedback: 'Feedback',
      region: 'Region',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callMethod: 'string',
      feedback: 'string',
      region: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

