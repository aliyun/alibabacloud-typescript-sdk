// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTaskInstanceLogRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the task instance. You can obtain the ID from the `PagingInfo.TaskInstances[].Id` parameter returned by the [ListTaskInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListTaskInstances) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
   */
  id?: number;
  /**
   * @remarks
   * The sequence number of the run to query. The value starts from `1`. You can call the [ListTaskInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListTaskInstances) operation by specifying the instance `Id` and obtain the sequence number from the `PagingInfo.TaskInstances[].RunNumber` parameter in the response. By default, the most recent run is queried.
   * 
   * @example
   * 1
   */
  runNumber?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      runNumber: 'RunNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      runNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

