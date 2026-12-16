// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossCloudDeploymentCandidatesResponseBodyDataDeploymentCandidates extends $dara.Model {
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
   * Premium statistics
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
   * The source publish baseline version at the time of the query.
   * 
   * @example
   * 7
   */
  objectVersion?: string;
  static names(): { [key: string]: string } {
    return {
      objectId: 'ObjectId',
      objectName: 'ObjectName',
      objectType: 'ObjectType',
      objectVersion: 'ObjectVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectId: 'string',
      objectName: 'string',
      objectType: 'string',
      objectVersion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossCloudDeploymentCandidatesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The cross-cloud deployment candidates.
   */
  deploymentCandidates?: ListCrossCloudDeploymentCandidatesResponseBodyDataDeploymentCandidates[];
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
   * The request ID.
   * 
   * @example
   * req-cross-cloud
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of matching records.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      deploymentCandidates: 'DeploymentCandidates',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentCandidates: { 'type': 'array', 'itemType': ListCrossCloudDeploymentCandidatesResponseBodyDataDeploymentCandidates },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.deploymentCandidates)) {
      $dara.Model.validateArray(this.deploymentCandidates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossCloudDeploymentCandidatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListCrossCloudDeploymentCandidatesResponseBodyData;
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
      data: ListCrossCloudDeploymentCandidatesResponseBodyData,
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

