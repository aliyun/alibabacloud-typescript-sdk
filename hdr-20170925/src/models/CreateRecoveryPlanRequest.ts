// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRecoveryPlanRequest extends $dara.Model {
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
   * The name of the recovery plan.
   * 
   * @example
   * test1
   */
  name?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * @example
   * s-xxxxxxxxxxxxxxxxxx
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      direction: 'Direction',
      name: 'Name',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      direction: 'string',
      name: 'string',
      sitePairId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

