// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRecoveryPlanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The details of the recovery plan.
   * 
   * @example
   * {
   *     "groups": [
   *         {
   *             "name": "Group-1",
   *             "id": "Group-1",
   *             "servers": [
   *                 {
   *                     "name": "sr-xxxxxxxxxxxxxxxxxx",
   *                     "serverId": "sr-xxxxxxxxxxxxxxxxxx",
   *                     "testFailoverAction": {
   *                         "eipAddressId": "",
   *                         "recoveryPostScriptContent": "",
   *                         "recoveryPostScriptType": "POWERSHELL",
   *                         "recoveryInstanceName": "HDR_Recovery-sr-xxxxxxxxxxxxxxxxxx-tfo",
   *                         "recoveryCpu": 2,
   *                         "recoveryMemory": 4294967296,
   *                         "recoveryUseEssd": false,
   *                         "recoveryUseSsd": false,
   *                         "recoveryReserveIp": false,
   *                         "recoveryUseDhcp": true,
   *                         "recoveryIpAddress": "",
   *                         "recoveryNetwork": "vsw-xxxxxxxxxxxxxxxxxx"
   *                     },
   *                     "testCleanupAction": {},
   *                     "changeRecoveryPointAction": {
   *                         "eipAddressId": "",
   *                         "recoveryPostScriptContent": "",
   *                         "recoveryPostScriptType": "POWERSHELL",
   *                         "recoveryInstanceName": "HDR_Recovery-sr-xxxxxxxxxxxxxxxxxx-cpr",
   *                         "recoveryCpu": 2,
   *                         "recoveryMemory": 4294967296,
   *                         "recoveryUseEssd": false,
   *                         "recoveryUseSsd": false,
   *                         "recoveryReserveIp": false,
   *                         "recoveryUseDhcp": true,
   *                         "recoveryIpAddress": "",
   *                         "recoveryNetwork": "vsw-xxxxxxxxxxxxxxxxxx"
   *                     },
   *                     "forcedFailoverAction": {
   *                         "eipAddressId": "",
   *                         "recoveryPostScriptContent": "",
   *                         "recoveryPostScriptType": "POWERSHELL",
   *                         "recoveryInstanceName": "HDR_Recovery-sr-xxxxxxxxxxxxxxxxxx-ffo",
   *                         "recoveryCpu": 2,
   *                         "recoveryMemory": 4294967296,
   *                         "recoveryUseEssd": false,
   *                         "recoveryUseSsd": false,
   *                         "recoveryReserveIp": false,
   *                         "recoveryUseDhcp": true,
   *                         "recoveryIpAddress": "",
   *                         "recoveryNetwork": "vsw-xxxxxxxxxxxxxxxxxx"
   *                     }
   *                 }
   *             ]
   *         }
   *     ]
   * }
   */
  content?: string;
  /**
   * @remarks
   * The direction of the recovery plan. Valid value: **forward**.
   * 
   * @example
   * forward
   */
  direction?: string;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The name of the recovery plan.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The ID of the recovery plan.
   * 
   * @example
   * rp-xxxxxxxxxxxxxxxxxx
   */
  recoveryPlanId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 6F3884EC-AECB-52EF-AFE3-BC13A9688DEB
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the recovery plan. Valid values:
   * 
   * - **creating**: Creating.
   * - **updating**: Updating.
   * - **deleting**: Deleting.
   * - **failed**: Failed.
   * - **init**: Initialized.
   * - **running**: Running.
   * 
   * @example
   * init
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      content: 'Content',
      direction: 'Direction',
      message: 'Message',
      name: 'Name',
      recoveryPlanId: 'RecoveryPlanId',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      content: 'string',
      direction: 'string',
      message: 'string',
      name: 'string',
      recoveryPlanId: 'string',
      requestId: 'string',
      status: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

