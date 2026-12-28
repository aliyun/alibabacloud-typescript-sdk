// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateJenkinsImageRegistryNameRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image repository. You can call the [PageImageRegistry](~~PageImageRegistry~~) operation to obtain this parameter.
   * 
   * @example
   * 25090
   */
  registryId?: number;
  /**
   * @remarks
   * The name of the image repository.
   * 
   * @example
   * a0603tk1
   */
  registryName?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account. You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 121.33.XXX.XXX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      registryId: 'RegistryId',
      registryName: 'RegistryName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      registryId: 'number',
      registryName: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

