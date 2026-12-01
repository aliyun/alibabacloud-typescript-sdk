// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRecoveryPointsRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * The ID of the protected server.
   * 
   * @example
   * sr-0008fj9dbe1xzlg6805i
   */
  serverId?: string;
  /**
   * @remarks
   * The start time from which to query available recovery points.
   * 
   * @example
   * 1633503912
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      securityToken: 'SecurityToken',
      serverId: 'ServerId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityToken: 'string',
      serverId: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

