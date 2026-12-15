// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAnalyzedResourceResponseBodyResource extends $dara.Model {
  /**
   * @remarks
   * The list of actions that external principals are allowed to perform on the resource. This parameter is returned only when an external access finding exists for the resource.
   */
  actions?: string[];
  /**
   * @remarks
   * The time when the resource was last analyzed. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2026-05-19T08:02:36Z
   */
  analyzedTime?: string;
  /**
   * @remarks
   * The time when the finding for the resource was created. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2026-05-18T14:04:55Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The reason for the analysis error, if an error occurred during analysis.
   * 
   * @example
   * ACCESS_DENIED
   */
  error?: string;
  /**
   * @remarks
   * Indicates whether all external access is allowed.
   * 
   * @example
   * true
   */
  isPublic?: boolean;
  /**
   * @remarks
   * The resource ARN.
   * 
   * @example
   * acs:ram::1944809621972557:role/testrole
   */
  resourceArn?: string;
  /**
   * @remarks
   * The ID of the account that owns the resource.
   * 
   * @example
   * 1944809621972557
   */
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * ACS::RAM::Role
   */
  resourceType?: string;
  /**
   * @remarks
   * The exposure paths. This parameter has a value only when the resource type is OSS Bucket.
   */
  sourceTypes?: string[];
  /**
   * @remarks
   * The current status of the finding generated from the analyzed resource.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The time when the finding for the resource was updated. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2026-05-19T08:02:36Z
   */
  updatedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'Actions',
      analyzedTime: 'AnalyzedTime',
      createdTime: 'CreatedTime',
      error: 'Error',
      isPublic: 'IsPublic',
      resourceArn: 'ResourceArn',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceType: 'ResourceType',
      sourceTypes: 'SourceTypes',
      status: 'Status',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      analyzedTime: 'string',
      createdTime: 'string',
      error: 'string',
      isPublic: 'boolean',
      resourceArn: 'string',
      resourceOwnerAccount: 'string',
      resourceType: 'string',
      sourceTypes: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
      updatedTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    if(Array.isArray(this.sourceTypes)) {
      $dara.Model.validateArray(this.sourceTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAnalyzedResourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * E50DF194-4173-5ECF-A2C1-EB2BF7C54868
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the analyzed resource.
   */
  resource?: GetAnalyzedResourceResponseBodyResource;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      resource: 'Resource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      resource: GetAnalyzedResourceResponseBodyResource,
    };
  }

  validate() {
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

