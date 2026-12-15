// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFindingsResponseBodyFindings extends $dara.Model {
  /**
   * @remarks
   * The time when the resource was last analyzed. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2024-02-15T08:30:00Z
   */
  analyzedTime?: string;
  /**
   * @remarks
   * The time when the finding was created. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2024-02-10T06:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The error message during analysis. This value is empty if no error occurred.
   * 
   * @example
   * ACCESS_DENIED
   */
  error?: string;
  /**
   * @remarks
   * The type of the finding.
   * 
   * @example
   * ExternalAccess
   */
  findingType?: string;
  /**
   * @remarks
   * The unique identifier of the finding.
   * 
   * @example
   * 53218979-82fe-476d-bba5-09879ef24b66
   */
  id?: string;
  /**
   * @remarks
   * The Alibaba Cloud Resource Name (ARN) of the analyzed resource.
   * 
   * @example
   * acs:oss:oss-cn-hangzhou:1234567890:my-bucket
   */
  resourceArn?: string;
  /**
   * @remarks
   * The account ID that owns the analyzed resource.
   * 
   * @example
   * 1234567890
   */
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The type of the analyzed resource.
   * 
   * @example
   * ACS::RAM::Role
   */
  resourceType?: string;
  /**
   * @remarks
   * The status of the finding. Valid values:
   * - Active: Active.
   * - Resolved: Resolved.
   * - Archived: Archived.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The time when the finding was last updated. The time is in ISO 8601 format in UTC.
   * 
   * @example
   * 2024-02-15T08:30:00Z
   */
  updatedTime?: string;
  static names(): { [key: string]: string } {
    return {
      analyzedTime: 'AnalyzedTime',
      createdTime: 'CreatedTime',
      error: 'Error',
      findingType: 'FindingType',
      id: 'Id',
      resourceArn: 'ResourceArn',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceType: 'ResourceType',
      status: 'Status',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzedTime: 'string',
      createdTime: 'string',
      error: 'string',
      findingType: 'string',
      id: 'string',
      resourceArn: 'string',
      resourceOwnerAccount: 'string',
      resourceType: 'string',
      status: 'string',
      updatedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFindingsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of findings.
   */
  findings?: ListFindingsResponseBodyFindings[];
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      findings: 'Findings',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      findings: { 'type': 'array', 'itemType': ListFindingsResponseBodyFindings },
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.findings)) {
      $dara.Model.validateArray(this.findings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

