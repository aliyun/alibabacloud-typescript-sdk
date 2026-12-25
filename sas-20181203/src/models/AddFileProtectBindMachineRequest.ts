// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddFileProtectBindMachineRequest extends $dara.Model {
  /**
   * @remarks
   * The list of servers for which the alert protection level is enabled.
   */
  alertUuids?: string[];
  /**
   * @remarks
   * The list of servers for which tamper-proofing is enabled.
   */
  blockUuids?: string[];
  /**
   * @remarks
   * The list of servers for which the file protection feature is disabled.
   */
  noneUuids?: string[];
  /**
   * @remarks
   * The ID of member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      alertUuids: 'AlertUuids',
      blockUuids: 'BlockUuids',
      noneUuids: 'NoneUuids',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertUuids: { 'type': 'array', 'itemType': 'string' },
      blockUuids: { 'type': 'array', 'itemType': 'string' },
      noneUuids: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.alertUuids)) {
      $dara.Model.validateArray(this.alertUuids);
    }
    if(Array.isArray(this.blockUuids)) {
      $dara.Model.validateArray(this.blockUuids);
    }
    if(Array.isArray(this.noneUuids)) {
      $dara.Model.validateArray(this.noneUuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

