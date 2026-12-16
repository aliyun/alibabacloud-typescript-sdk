// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDIJobLogRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Use the Id field instead.
   * 
   * @example
   * 10000
   * 
   * @deprecated
   */
  DIJobId?: number;
  /**
   * @remarks
   * The ID of the failover.
   * 
   * @example
   * 10
   */
  failoverId?: number;
  /**
   * @remarks
   * The ID of the data integration synchronization task for which you want to query runtime logs. This parameter is required. You can obtain the ID from the PagingInfo.DIJobs[].Id field in the response of the [ListDIJobs](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDIJobs) operation.
   * 
   * @example
   * 10000
   */
  id?: number;
  /**
   * @remarks
   * The ID of the instance.
   * 
   * @example
   * 6153616438
   */
  instanceId?: number;
  /**
   * @remarks
   * The node type. This parameter is applicable only to tasks in Resource Group 2.0. Valid values:
   * * **MASTER**: Retrieves JobManager logs.
   * * **WORKER**: Retrieves TaskManager logs.
   * 
   * @example
   * MASTER
   */
  nodeType?: string;
  /**
   * @remarks
   * The page number for paging. The value must be a positive integer greater than or equal to 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  static names(): { [key: string]: string } {
    return {
      DIJobId: 'DIJobId',
      failoverId: 'FailoverId',
      id: 'Id',
      instanceId: 'InstanceId',
      nodeType: 'NodeType',
      pageNumber: 'PageNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DIJobId: 'number',
      failoverId: 'number',
      id: 'number',
      instanceId: 'number',
      nodeType: 'string',
      pageNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

