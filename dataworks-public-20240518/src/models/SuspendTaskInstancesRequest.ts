// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SuspendTaskInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The comment.
   * 
   * @example
   * this is a comment
   */
  comment?: string;
  /**
   * @remarks
   * The IDs of the task instances to pause. You can specify up to 100 IDs per request. To obtain the IDs, call the [ListTaskInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListTaskInstances) operation and use the values of `PagingInfo.TaskInstances[].Id` in the response.
   */
  ids?: number[];
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      ids: 'Ids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      ids: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.ids)) {
      $dara.Model.validateArray(this.ids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

