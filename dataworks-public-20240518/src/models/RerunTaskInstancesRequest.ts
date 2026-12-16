// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RerunTaskInstancesRequest extends $dara.Model {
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
   * The list of IDs of the task instances to rerun. You can specify up to 100 IDs at a time. You can obtain the IDs from the PagingInfo.TaskInstances[].Id field in the response of the [ListTaskInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListTaskInstances) operation.
   */
  ids?: number[];
  /**
   * @remarks
   * Specifies whether to refresh the task configuration before rerunning the instance. A value of true indicates that the latest configuration of the task is used. Default value: false, which indicates that the current configuration of the instance is used.
   * 
   * @example
   * false
   */
  useLatestConfig?: boolean;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      ids: 'Ids',
      useLatestConfig: 'UseLatestConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      ids: { 'type': 'array', 'itemType': 'number' },
      useLatestConfig: 'boolean',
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

