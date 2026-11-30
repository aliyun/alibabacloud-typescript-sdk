// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryMediaIndexJobResponseBodyIndexJobInfoList extends $dara.Model {
  /**
   * @remarks
   * The completion time.
   * 
   * @example
   * 2023-11-21 11:33:51
   */
  gmtFinish?: string;
  /**
   * @remarks
   * The submission time.
   * 
   * @example
   * 2023-11-21 11:33:50
   */
  gmtSubmit?: string;
  /**
   * @remarks
   * The index category. Valid values:
   * - mm: Large model.
   * - face: Face.
   * - aiLabel: Intelligent tag.
   * 
   * @example
   * mm
   */
  indexType?: string;
  /**
   * @remarks
   * The task status. Valid values: 
   * - Running: Running.
   * - Success: Successful.
   * - Fail: Failed.
   * 
   * @example
   * Success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      gmtFinish: 'GmtFinish',
      gmtSubmit: 'GmtSubmit',
      indexType: 'IndexType',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gmtFinish: 'string',
      gmtSubmit: 'string',
      indexType: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryMediaIndexJobResponseBody extends $dara.Model {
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
   * The list of index task information.
   */
  indexJobInfoList?: QueryMediaIndexJobResponseBodyIndexJobInfoList[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4E84BE44-58A7-****-****-FBEBEA16EF94
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. Valid values:
   * - true: Successful.
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      indexJobInfoList: 'IndexJobInfoList',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      indexJobInfoList: { 'type': 'array', 'itemType': QueryMediaIndexJobResponseBodyIndexJobInfoList },
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.indexJobInfoList)) {
      $dara.Model.validateArray(this.indexJobInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

