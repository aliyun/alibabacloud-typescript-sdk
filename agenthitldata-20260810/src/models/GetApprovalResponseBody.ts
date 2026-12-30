// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class GetApprovalResponseBodyAssignedApproverInfoApprovers extends $dara.Model {
  /**
   * @remarks
   * The ID of the assigned approver.
   * 
   * @example
   * 20000001****
   */
  approverPrincipalId?: string;
  /**
   * @remarks
   * The name of the RAM user who is the assigned approver. This field is returned only when the username can be queried.
   * 
   * @example
   * demo-approver
   */
  approverPrincipalName?: string;
  /**
   * @remarks
   * The type of the assigned approver.
   * 
   * @example
   * sub
   */
  approverPrincipalType?: string;
  static names(): { [key: string]: string } {
    return {
      approverPrincipalId: 'ApproverPrincipalId',
      approverPrincipalName: 'ApproverPrincipalName',
      approverPrincipalType: 'ApproverPrincipalType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approverPrincipalId: 'string',
      approverPrincipalName: 'string',
      approverPrincipalType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetApprovalResponseBodyAssignedApproverInfo extends $dara.Model {
  /**
   * @remarks
   * The list of assigned approvers. Each item describes a principal assigned to process the request.
   */
  approvers?: GetApprovalResponseBodyAssignedApproverInfoApprovers[];
  static names(): { [key: string]: string } {
    return {
      approvers: 'Approvers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvers: { 'type': 'array', 'itemType': GetApprovalResponseBodyAssignedApproverInfoApprovers },
    };
  }

  validate() {
    if(Array.isArray(this.approvers)) {
      $dara.Model.validateArray(this.approvers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetApprovalResponseBodyPostApprovalExecution extends $dara.Model {
  /**
   * @remarks
   * The default post-approval execution mode for the approval request. This default value is used when you call ProcessApproval to approve the request without specifying an execution mode. Valid values:
   * - RequireConfirm: Secondary confirmation is required before execution after the request is approved.
   * - AutoExecute: The request is automatically executed after approval without secondary confirmation.
   * 
   * @example
   * RequireConfirm
   */
  defaultMode?: string;
  /**
   * @remarks
   * The actual post-approval execution mode selected when the request is approved. This field is returned only when the status of the approval request is APPROVED and the execution mode is recorded. Valid values:
   * - RequireConfirm: Secondary confirmation is required before execution after the request is approved.
   * - AutoExecute: The request is automatically executed after approval without secondary confirmation.
   * 
   * @example
   * AutoExecute
   */
  selectedMode?: string;
  /**
   * @remarks
   * The list of post-approval execution modes supported by the approval request.
   */
  supportedModes?: string[];
  static names(): { [key: string]: string } {
    return {
      defaultMode: 'DefaultMode',
      selectedMode: 'SelectedMode',
      supportedModes: 'SupportedModes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultMode: 'string',
      selectedMode: 'string',
      supportedModes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.supportedModes)) {
      $dara.Model.validateArray(this.supportedModes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetApprovalResponseBody extends $dara.Model {
  /**
   * @remarks
   * The action plan submitted for approval, which lists the actions to be executed.
   * 
   * @example
   * Actions requiring approval (1 item)
   * 
   * ECS API calls (1 item)
   * - Call DeleteInstance 1 time (version: 2014-05-26)
   */
  actionPlan?: string;
  /**
   * @remarks
   * The execution scenario of the agent. Valid values:
   * - Chat
   * - ScheduledTask
   * 
   * @example
   * Chat
   */
  agentScene?: string;
  /**
   * @remarks
   * The ID of the approval request. You can use this ID to query the details of the approval request or process the approval request.
   * 
   * @example
   * APR-cn-hangzhou-00000000-0000-4000-8000-000000000001
   */
  approvalReqId?: string;
  /**
   * @remarks
   * The time when the approval request was actually processed. This field may have a value when the request is approved, rejected, or recalled. Approval requests created in a region use UTC time. The Z in the example indicates UTC.
   * 
   * @example
   * 2026-09-09T11:50:00Z
   */
  approvedAt?: string;
  /**
   * @remarks
   * The ID of the principal that actually approved, rejected, or recalled the request.
   * 
   * @example
   * 20000001****
   */
  approverPrincipalId?: string;
  /**
   * @remarks
   * The name of the RAM user who actually processed the approval request. This field is returned only when the username can be queried.
   * 
   * @example
   * demo-approver
   */
  approverPrincipalName?: string;
  /**
   * @remarks
   * The type of the principal that actually processed the approval request. This type is used together with ApproverPrincipalId to identify the actual processor.
   * 
   * @example
   * sub
   */
  approverPrincipalType?: string;
  /**
   * @remarks
   * The information about the assigned approvers configured for the approval request.
   */
  assignedApproverInfo?: GetApprovalResponseBodyAssignedApproverInfo;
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
   * The time when the approval request was created. Approval requests created in a region use UTC time. The Z in the example indicates UTC.
   * 
   * @example
   * 2026-09-09T11:45:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description of the action plan provided by the initiator when submitting the approval request.
   * 
   * @example
   * Clean up temporary ECS instances after testing is complete
   */
  description?: string;
  /**
   * @remarks
   * The expiration time of the approval request. Approval requests created in a region use UTC time. The Z in the example indicates UTC.
   * 
   * @example
   * 2026-09-09T12:00:00Z
   */
  expiredAt?: string;
  /**
   * @remarks
   * The information about the post-approval execution policy, including the supported execution modes, the default execution mode, and the selected execution mode after approval. This field is returned only when a post-approval execution policy is configured during the creation of the approval request.
   */
  postApprovalExecution?: GetApprovalResponseBodyPostApprovalExecution;
  /**
   * @remarks
   * The ID of the Alibaba Cloud region to which the approval request belongs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the request. You can use the ID to correlate requests and troubleshoot issues.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000002
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the principal that initiated the approval request. This ID is used together with RequesterPrincipalType to identify the initiator.
   * 
   * @example
   * 20000000****
   */
  requesterPrincipalId?: string;
  /**
   * @remarks
   * The name of the RAM user who initiated the approval request. This field is returned only when the username can be queried.
   * 
   * @example
   * demo-requester
   */
  requesterPrincipalName?: string;
  /**
   * @remarks
   * The type of the principal that initiated the approval request. Valid values:
   * - sub: RAM user.
   * - customer: Alibaba Cloud account.
   * - AssumedRoleUser: session principal that assumes a RAM role.
   * 
   * @example
   * sub
   */
  requesterPrincipalType?: string;
  /**
   * @remarks
   * The risk summary of the action plan, which summarizes the actions in the plan and the actions that require approval.
   * 
   * @example
   * A total of 1 action, all of which require approval: 1 ECS API call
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
   * The current status of the approval request. Valid values:
   * - PENDING: The request is pending.
   * - APPROVED: The request is approved.
   * - REJECTED: The request is rejected.
   * - RECALLED: The request is recalled.
   * - EXPIRED: The request has expired.
   * 
   * @example
   * APPROVED
   */
  status?: string;
  /**
   * @remarks
   * The title of the approval request, which summarizes the action plan submitted for approval.
   * 
   * @example
   * Clean up ECS instances in the test environment
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      actionPlan: 'ActionPlan',
      agentScene: 'AgentScene',
      approvalReqId: 'ApprovalReqId',
      approvedAt: 'ApprovedAt',
      approverPrincipalId: 'ApproverPrincipalId',
      approverPrincipalName: 'ApproverPrincipalName',
      approverPrincipalType: 'ApproverPrincipalType',
      assignedApproverInfo: 'AssignedApproverInfo',
      clientAgentName: 'ClientAgentName',
      createdAt: 'CreatedAt',
      description: 'Description',
      expiredAt: 'ExpiredAt',
      postApprovalExecution: 'PostApprovalExecution',
      regionId: 'RegionId',
      requestId: 'RequestId',
      requesterPrincipalId: 'RequesterPrincipalId',
      requesterPrincipalName: 'RequesterPrincipalName',
      requesterPrincipalType: 'RequesterPrincipalType',
      riskSummary: 'RiskSummary',
      serverAgentName: 'ServerAgentName',
      status: 'Status',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionPlan: 'string',
      agentScene: 'string',
      approvalReqId: 'string',
      approvedAt: 'string',
      approverPrincipalId: 'string',
      approverPrincipalName: 'string',
      approverPrincipalType: 'string',
      assignedApproverInfo: GetApprovalResponseBodyAssignedApproverInfo,
      clientAgentName: 'string',
      createdAt: 'string',
      description: 'string',
      expiredAt: 'string',
      postApprovalExecution: GetApprovalResponseBodyPostApprovalExecution,
      regionId: 'string',
      requestId: 'string',
      requesterPrincipalId: 'string',
      requesterPrincipalName: 'string',
      requesterPrincipalType: 'string',
      riskSummary: 'string',
      serverAgentName: 'string',
      status: 'string',
      title: 'string',
    };
  }

  validate() {
    if(this.assignedApproverInfo && typeof (this.assignedApproverInfo as any).validate === 'function') {
      (this.assignedApproverInfo as any).validate();
    }
    if(this.postApprovalExecution && typeof (this.postApprovalExecution as any).validate === 'function') {
      (this.postApprovalExecution as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

