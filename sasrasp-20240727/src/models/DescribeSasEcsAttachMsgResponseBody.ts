// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasEcsAttachMsgResponseBodyEcsAttachMsgList extends $dara.Model {
  /**
   * @remarks
   * The RASP accessed state. Valid values:
   * - 0: Success.
   * - -1: Dynamic injection exception.
   * - -2: No RASP instance exists for the corresponding PID.
   * - -11: Dynamic installation timeout.
   * 
   * @example
   * 0
   */
  attachState?: number;
  /**
   * @remarks
   * The RASP onboarding time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1711555200
   */
  attachTime?: number;
  /**
   * @remarks
   * The command line used to start the process.
   * 
   * @example
   * java -jar app.jar
   */
  cmdLine?: string;
  /**
   * @remarks
   * The exception information during the RASP onboarding process.
   * 
   * @example
   * Manually onboarded
   */
  errorMsg?: string;
  /**
   * @remarks
   * The process ID.
   * 
   * @example
   * 12345
   */
  pid?: number;
  /**
   * @remarks
   * The raw onboarding information reported by the probe in text format.
   * 
   * @example
   * attach success
   */
  rawMessage?: string;
  static names(): { [key: string]: string } {
    return {
      attachState: 'AttachState',
      attachTime: 'AttachTime',
      cmdLine: 'CmdLine',
      errorMsg: 'ErrorMsg',
      pid: 'Pid',
      rawMessage: 'RawMessage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachState: 'number',
      attachTime: 'number',
      cmdLine: 'string',
      errorMsg: 'string',
      pid: 'number',
      rawMessage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSasEcsAttachMsgResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of RASP onboarding details for the ECS asset.
   */
  ecsAttachMsgList?: DescribeSasEcsAttachMsgResponseBodyEcsAttachMsgList[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DF0B5683-6BD3-5FDC-AC67-774F8414DF0A
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of onboarding detail records that meet the query conditions.
   * 
   * @example
   * 289
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      ecsAttachMsgList: 'EcsAttachMsgList',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ecsAttachMsgList: { 'type': 'array', 'itemType': DescribeSasEcsAttachMsgResponseBodyEcsAttachMsgList },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ecsAttachMsgList)) {
      $dara.Model.validateArray(this.ecsAttachMsgList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

