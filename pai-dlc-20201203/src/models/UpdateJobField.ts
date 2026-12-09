// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateJobField extends $dara.Model {
  /**
   * @remarks
   * The expected value of the UpdateJob asynchronous operation.
   * 
   * @example
   * [\"dlcxxx-master-0\"]
   */
  expectedValue?: string;
  /**
   * @remarks
   * The field of the UpdateJob asynchronous operation.
   * 
   * @example
   * HotReplace
   */
  field?: string;
  /**
   * @remarks
   * The ID of the UpdateJob asynchronous operation.
   * 
   * @example
   * oper14xxx
   */
  operationID?: string;
  /**
   * @remarks
   * The error code of the UpdateJob asynchronous operation.
   * 
   * @example
   * Completed
   */
  reasonCode?: string;
  /**
   * @remarks
   * The error message of the UpdateJob asynchronous operation.
   * 
   * @example
   * ""
   */
  reasonMessage?: string;
  /**
   * @remarks
   * The status of the UpdateJob asynchronous operation.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      expectedValue: 'ExpectedValue',
      field: 'Field',
      operationID: 'OperationID',
      reasonCode: 'ReasonCode',
      reasonMessage: 'ReasonMessage',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expectedValue: 'string',
      field: 'string',
      operationID: 'string',
      reasonCode: 'string',
      reasonMessage: 'string',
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

