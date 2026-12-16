// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossCloudExportPipelineRunItemsResponseBodyDataPipelineRunItems extends $dara.Model {
  /**
   * @remarks
   * The type of the change.
   * 
   * @example
   * UPDATE
   */
  changeType?: string;
  /**
   * @remarks
   * The error code returned when the operation fails.
   * 
   * @example
   * DeploymentFailed
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the operation fails.
   * 
   * @example
   * Deployment failed
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the object in the source workspace.
   * 
   * @example
   * 8600000000000000001
   */
  objectId?: string;
  /**
   * @remarks
   * The name of the object.
   * 
   * @example
   * Premium Statistics
   */
  objectName?: string;
  /**
   * @remarks
   * The registered name of the node type.
   * 
   * @example
   * ODPS_SQL
   */
  objectType?: string;
  /**
   * @remarks
   * The source publish version read for the current packaging. This parameter can be empty for offline items.
   * 
   * @example
   * 7
   */
  objectVersion?: string;
  /**
   * @remarks
   * The packaging status of the object.
   * 
   * @example
   * Success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      changeType: 'ChangeType',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      objectId: 'ObjectId',
      objectName: 'ObjectName',
      objectType: 'ObjectType',
      objectVersion: 'ObjectVersion',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeType: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      objectId: 'string',
      objectName: 'string',
      objectType: 'string',
      objectVersion: 'string',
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

export class ListCrossCloudExportPipelineRunItemsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The deployment items that are actually packaged from the source.
   */
  pipelineRunItems?: ListCrossCloudExportPipelineRunItemsResponseBodyDataPipelineRunItems[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * req-cross-cloud
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records that meet the conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      pipelineRunItems: 'PipelineRunItems',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      pipelineRunItems: { 'type': 'array', 'itemType': ListCrossCloudExportPipelineRunItemsResponseBodyDataPipelineRunItems },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.pipelineRunItems)) {
      $dara.Model.validateArray(this.pipelineRunItems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossCloudExportPipelineRunItemsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListCrossCloudExportPipelineRunItemsResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * req-cross-cloud
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListCrossCloudExportPipelineRunItemsResponseBodyData,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

