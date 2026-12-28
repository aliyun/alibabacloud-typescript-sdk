// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSimilarEventScenariosRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account in the resource directory, which is an Alibaba Cloud account.
   * >You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the alert event.
   * >You can call the [DescribeSuspEvents](~~DescribeSuspEvents~~) operation to retrieve this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 12321
   */
  securityEventId?: number;
  /**
   * @remarks
   * The IP address of the access source.
   * 
   * @example
   * 112.214.XX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      securityEventId: 'SecurityEventId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      securityEventId: 'number',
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

