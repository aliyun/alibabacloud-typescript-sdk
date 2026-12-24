// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListApprovalsResponseBodyApprovals extends $dara.Model {
  /**
   * @remarks
   * The execution scenario of the agent.
   * - Chat
   * - ScheduledTask
   * 
   * @example
   * Chat
   */
  agentScene?: string;
  /**
   * @remarks
   * The approval ID. Use this ID to query approval details or process the approval.
   * 
   * @example
   * APR-cn-hangzhou-00000000-0000-4000-8000-000000000001
   */
  approvalReqId?: string;
  /**
   * @remarks
   * The name of the client agent that initiated the operation.
   * 
   * @example
   * demo-client-agent
   */
  clientAgentName?: string;
  /**
   * @remarks
   * The creation time of the approval. Approvals created in a region use UTC time. The Z in the example indicates UTC.
   * 
   * @example
   * 2026-09-09T11:45:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The expiration time of the approval. Approvals created in a region use UTC time. The Z in the example indicates UTC.
   * 
   * @example
   * 2026-09-09T12:00:00Z
   */
  expiredAt?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud region to which the approval belongs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The identifier of the principal that initiated the approval. This identifier is used together with RequesterPrincipalType to identify the initiator.
   * 
   * @example
   * 20000000****
   */
  requesterPrincipalId?: string;
  /**
   * @remarks
   * The type of the principal that initiated the approval. Valid values:
   * - sub: A RAM user.
   * - customer: An Alibaba Cloud account.
   * - AssumedRoleUser: A session principal that assumes a RAM role.
   * 
   * @example
   * sub
   */
  requesterPrincipalType?: string;
  /**
   * @remarks
   * The risk summary of the operation plan, which outlines the actions in the plan and the actions that require approval.
   * 
   * @example
   * A total of 1 action is included, all of which require approval: 1 ECS API call
   */
  riskSummary?: string;
  /**
   * @remarks
   * The name of the server agent involved in the operation.
   * 
   * @example
   * demo-server-agent
   */
  serverAgentName?: string;
  /**
   * @remarks
   * The current status of the approval. Valid values:
   * - PENDING: The approval is pending.
   * - APPROVED: The approval has been approved.
   * - REJECTED: The approval has been rejected.
   * - RECALLED: The approval has been recalled.
   * - EXPIRED: The approval has expired.
   * 
   * @example
   * APPROVED
   */
  status?: string;
  /**
   * @remarks
   * The title of the approval, which summarizes the operation plan submitted for approval.
   * 
   * @example
   * Clean up ECS instances in the test environment
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      agentScene: 'AgentScene',
      approvalReqId: 'ApprovalReqId',
      clientAgentName: 'ClientAgentName',
      createdAt: 'CreatedAt',
      expiredAt: 'ExpiredAt',
      regionId: 'RegionId',
      requesterPrincipalId: 'RequesterPrincipalId',
      requesterPrincipalType: 'RequesterPrincipalType',
      riskSummary: 'RiskSummary',
      serverAgentName: 'ServerAgentName',
      status: 'Status',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentScene: 'string',
      approvalReqId: 'string',
      clientAgentName: 'string',
      createdAt: 'string',
      expiredAt: 'string',
      regionId: 'string',
      requesterPrincipalId: 'string',
      requesterPrincipalType: 'string',
      riskSummary: 'string',
      serverAgentName: 'string',
      status: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListApprovalsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of approval summaries on the current page.
   */
  approvals?: ListApprovalsResponseBodyApprovals[];
  /**
   * @remarks
   * Indicates whether there is a next page. Valid values:
   * - true: There is a next page. You can use the returned NextToken to continue the query.
   * - false: The last page is reached.
   */
  isTruncated?: boolean;
  /**
   * @remarks
   * The maximum number of approvals returned per page in the current query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. If IsTruncated is true, pass this value as is in the next ListApprovals request. The last page does not have a pagination token. The example is desensitized.
   * 
   * @example
   * QVJDLnsiYmVmb3Jl****
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the API request, which is used to correlate requests and troubleshoot issues.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000002
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      approvals: 'Approvals',
      isTruncated: 'IsTruncated',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvals: { 'type': 'array', 'itemType': ListApprovalsResponseBodyApprovals },
      isTruncated: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.approvals)) {
      $dara.Model.validateArray(this.approvals);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

