// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddUnknownThreatDetectProcessRequestProcessList extends $dara.Model {
  /**
   * @remarks
   * The MD5 hash of the process.
   * 
   * @example
   * e59b63ae983377f131ab20ec0d******
   */
  md5?: string;
  /**
   * @remarks
   * The process path.
   * 
   * @example
   * /bin/rm
   */
  processPath?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * 1330
   */
  remark?: string;
  /**
   * @remarks
   * The SHA-256 hash of the process.
   * 
   * @example
   * f204693a7d2ce99d6c4434e550d985ee1c7be7cb5dd9a76094369af0d2******
   */
  sha256?: string;
  static names(): { [key: string]: string } {
    return {
      md5: 'Md5',
      processPath: 'ProcessPath',
      remark: 'Remark',
      sha256: 'Sha256',
    };
  }

  static types(): { [key: string]: any } {
    return {
      md5: 'string',
      processPath: 'string',
      remark: 'string',
      sha256: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddUnknownThreatDetectProcessRequest extends $dara.Model {
  /**
   * @remarks
   * The list of specified event IDs.
   */
  eventIdList?: number[];
  /**
   * @remarks
   * The handling remark.
   * 
   * @example
   * Confirmed
   */
  handleRemark?: string;
  /**
   * @remarks
   * The process list.
   */
  processList?: AddUnknownThreatDetectProcessRequestProcessList[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of UUIDs of the assets to which the process is to be added.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      eventIdList: 'EventIdList',
      handleRemark: 'HandleRemark',
      processList: 'ProcessList',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventIdList: { 'type': 'array', 'itemType': 'number' },
      handleRemark: 'string',
      processList: { 'type': 'array', 'itemType': AddUnknownThreatDetectProcessRequestProcessList },
      resourceDirectoryAccountId: 'number',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.eventIdList)) {
      $dara.Model.validateArray(this.eventIdList);
    }
    if(Array.isArray(this.processList)) {
      $dara.Model.validateArray(this.processList);
    }
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

