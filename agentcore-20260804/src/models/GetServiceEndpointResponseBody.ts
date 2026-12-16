// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetServiceEndpointResponseBodyDataAccessUrls extends $dara.Model {
  /**
   * @remarks
   * The type of the access URL. Valid values: INTERNET and VPC.
   * 
   * @example
   * INTERNET
   */
  accessType?: string;
  /**
   * @remarks
   * The status of the access URL. Valid values: CREATING, READY, and DEGRADED.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The reason for the access URL status. A specific reason is returned when the status is abnormal.
   * 
   * @example
   * ServiceEndpoint.Provider.Unavailable: no provider for the target type
   */
  statusReason?: string;
  /**
   * @remarks
   * The access URL.
   * 
   * @example
   * https://endpoint.example.com
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      accessType: 'accessType',
      status: 'status',
      statusReason: 'statusReason',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      status: 'string',
      statusReason: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataAuthentication extends $dara.Model {
  /**
   * @remarks
   * The authentication method. NONE indicates that no authentication is required. API_KEY indicates that authentication is performed by passing an API key through the x-api-key request header.
   * 
   * @example
   * API_KEY
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataEffectiveCapacity extends $dara.Model {
  /**
   * @remarks
   * Read-only and maps to RM autoScalingStatus.effectiveLimits.maxSandboxes. If effectiveCapacity is not null, this value must be returned in pairs with the minimum value. The value is non-negative and not less than the minimum value. 0 is a valid value. The read value is not truncated by the upper limit of 100 in the written configuration.
   * 
   * @example
   * 20
   */
  maxSandboxCount?: number;
  /**
   * @remarks
   * Read-only and maps to RM autoScalingStatus.effectiveLimits.minSandboxes. If effectiveCapacity is not null, this value must be returned in pairs with the maximum value. The value is non-negative and not greater than the maximum value. The read value is not truncated by the upper limit of 100 in the written configuration.
   * 
   * @example
   * 8
   */
  minSandboxCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxSandboxCount: 'maxSandboxCount',
      minSandboxCount: 'minSandboxCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxSandboxCount: 'number',
      minSandboxCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicyPoliciesTimePoints extends $dara.Model {
  /**
   * @remarks
   * The target maximum number of instances. This parameter is required. Valid values are integers from 1 to 100.
   * 
   * @example
   * 5
   */
  maxInstances?: number;
  /**
   * @remarks
   * The target minimum number of instances. This parameter is required. Valid values are integers from 0 to 100. The value cannot be greater than the maxInstances value of the same item.
   * 
   * @example
   * 1
   */
  minInstances?: number;
  /**
   * @remarks
   * The days of the month. This parameter is required only for each trigger point of a monthly cycle. It cannot be empty and must contain unique values. Valid values are integers from 1 to 31. Each row is selected independently. Triggers do not occur on dates that do not exist in a specific month, and they are not postponed to the end of the month. This parameter must be omitted for other cycles.
   */
  monthDays?: number[];
  /**
   * @remarks
   * The trigger time. This parameter is required and must be in the HH:mm:ss format. It is interpreted in the time zone of the associated policy. The time is accurate to the minute, and the seconds are fixed at 00.
   * 
   * @example
   * 09:00:00
   */
  time?: string;
  /**
   * @remarks
   * The days of the week. This parameter is required only for each trigger point of a weekly cycle. It cannot be empty and must contain unique values. Valid values are integers from 1 to 7, where 1 indicates Monday and 7 indicates Sunday. Each row is selected independently. This parameter must be omitted for other cycles.
   */
  weekdays?: number[];
  static names(): { [key: string]: string } {
    return {
      maxInstances: 'maxInstances',
      minInstances: 'minInstances',
      monthDays: 'monthDays',
      time: 'time',
      weekdays: 'weekdays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxInstances: 'number',
      minInstances: 'number',
      monthDays: { 'type': 'array', 'itemType': 'number' },
      time: 'string',
      weekdays: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.monthDays)) {
      $dara.Model.validateArray(this.monthDays);
    }
    if(Array.isArray(this.weekdays)) {
      $dara.Model.validateArray(this.weekdays);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicyPolicies extends $dara.Model {
  /**
   * @remarks
   * The end time of the validity period. This parameter is required only when validity is set to range. The format is the same as startTime, the seconds are fixed at 00, and the value must be later than startTime. The interval does not include the end time. If validity is set to forever, the start and end times must be omitted. Valid dates and cross-field constraints are validated by the console.
   * 
   * @example
   * 2026-12-01T00:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The policy identifier. This parameter is required and must be unique and stable within the endpoint. It is generated by the frontend when a policy is added, and is retained during editing and retries.
   * 
   * @example
   * policy-weekday
   */
  id?: string;
  /**
   * @remarks
   * The priority of the policy. This parameter is required. A value of 5 indicates normal priority, and 10 indicates high priority. When you add a policy, the default selection is normal priority. You must explicitly provide this parameter upon submission, and no default value is set by the API. When dynamicPolicy.enabled is ultimately set to true, the validity periods of high-priority policies cannot overlap, except for end-to-end connections. Long-term high-priority policies can overlap with other high-priority policies. When the feature is disabled, overlapping drafts can be saved, and the final configuration is validated when the feature is re-enabled. The validity of other fields and trigger conflicts within the policy are always validated. The priority parameter must be explicitly provided.
   * 
   * @example
   * 5
   */
  priority?: number;
  /**
   * @remarks
   * The recurrence cycle. This parameter is required. A value of daily indicates every day, weekly indicates every week, and monthly indicates every month. Only submit fields that correspond to the specified cycle.
   * 
   * @example
   * weekly
   */
  repeat?: string;
  /**
   * @remarks
   * The start time of the validity period. This parameter is required only when validity is set to range. The value must be in the YYYY-MM-DDTHH:mm:ss format in the policy time zone, without a time zone offset. The seconds are fixed at 00. The interval includes the start time. When you edit the policy, existing past start times are retained, and updates or retries are not rejected simply because the start time is earlier than the current time.
   * 
   * @example
   * 2026-11-01T00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The periodic trigger time points. This parameter is required and cannot be empty. Each item must be complete. The days of the week or days of the month are configured independently for each item. Within the same policy, daily triggers conflict if they have the same time. Weekly and monthly triggers conflict only if they have the same time and intersecting date sets. This is validated by the console.
   */
  timePoints?: GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicyPoliciesTimePoints[];
  /**
   * @remarks
   * The time zone of the policy. This parameter is required and must be a valid IANA time zone. All dates and times in this policy are interpreted in this time zone.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  /**
   * @remarks
   * The validity period type of the policy. This parameter is required. A value of forever indicates long-term validity, and range indicates short-term validity. After expiration, the policy and its trigger results exit the current calculation, and the remaining policies are recalculated. If no candidates are available, the baseline values are restored. Saved configurations are not automatically deleted.
   * 
   * @example
   * range
   */
  validity?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      id: 'id',
      priority: 'priority',
      repeat: 'repeat',
      startTime: 'startTime',
      timePoints: 'timePoints',
      timeZone: 'timeZone',
      validity: 'validity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      id: 'string',
      priority: 'number',
      repeat: 'string',
      startTime: 'string',
      timePoints: { 'type': 'array', 'itemType': GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicyPoliciesTimePoints },
      timeZone: 'string',
      validity: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.timePoints)) {
      $dara.Model.validateArray(this.timePoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicy extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable dynamic policies. This parameter is required when you create a resource. If you omit this parameter during an update, the original value is retained. If you disable this feature, existing policies are retained and the baseline upper and lower limits are restored. If you re-enable this feature, calculations are performed immediately. When this feature is ultimately enabled, policies cannot be empty.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The complete list of dynamic policies. This parameter is required when you create a resource. If you omit this parameter during an update, the original list is retained. If you pass this parameter, the entire list is replaced instead of being merged by ID. To clear the list, you must also ensure that enabled is ultimately set to false. Each item must be complete. Required conditions and cross-field constraints are validated by the server. The display order does not indicate priority.
   */
  policies?: GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicyPolicies[];
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      policies: 'policies',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      policies: { 'type': 'array', 'itemType': GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicyPolicies },
    };
  }

  validate() {
    if(Array.isArray(this.policies)) {
      $dara.Model.validateArray(this.policies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataElasticityPolicy extends $dara.Model {
  /**
   * @remarks
   * The saved dynamic policy configuration. If the baseline configuration before release lacks dynamicPolicy, it is supplemented with enabled=false and policies=[].
   */
  dynamicPolicy?: GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicy;
  /**
   * @remarks
   * Independent of dynamicPolicy.enabled. If omitted during an update, the original value is retained.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The saved or backfilled basic maximum number of instances. The value is not less than minSandboxCount. The historical value can exceed 100, and the read value is not truncated. The basic value is used when dynamic scaling is disabled or no candidate is available.
   * 
   * @example
   * 5
   */
  maxSandboxCount?: number;
  /**
   * @remarks
   * The saved target value. The historical default value is backfilled as 0, and the original value is retained when switching to timed scheduling.
   * 
   * @example
   * 2
   */
  minIdleSessions?: number;
  /**
   * @remarks
   * The saved or backfilled basic minimum number of instances. The value is non-negative and not greater than maxSandboxCount. The historical value can exceed 100, and the read value is not truncated. A newly written complete configuration must still meet the 0 to 100 range.
   * 
   * @example
   * 1
   */
  minSandboxCount?: number;
  /**
   * @remarks
   * SESSION_WATERLINE supplements the capacity based on the number of idle sessions. SCHEDULED schedules based on timed rules. Old requests are derived based on the dynamicPolicy switch and non-null rules.
   * 
   * @example
   * SESSION_WATERLINE
   */
  scalingMode?: string;
  static names(): { [key: string]: string } {
    return {
      dynamicPolicy: 'dynamicPolicy',
      enabled: 'enabled',
      maxSandboxCount: 'maxSandboxCount',
      minIdleSessions: 'minIdleSessions',
      minSandboxCount: 'minSandboxCount',
      scalingMode: 'scalingMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dynamicPolicy: GetServiceEndpointResponseBodyDataElasticityPolicyDynamicPolicy,
      enabled: 'boolean',
      maxSandboxCount: 'number',
      minIdleSessions: 'number',
      minSandboxCount: 'number',
      scalingMode: 'string',
    };
  }

  validate() {
    if(this.dynamicPolicy && typeof (this.dynamicPolicy as any).validate === 'function') {
      (this.dynamicPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataSessionCapacity extends $dara.Model {
  /**
   * @remarks
   * Obtained from RM autoScalingStatus.countedSandboxes and used for the waterline page.
   * 
   * @example
   * 2
   * 
   * **if can be null:**
   * true
   */
  currentInstances?: number;
  /**
   * @remarks
   * Obtained from the total number of idle slots in the runtime environment corresponding to this endpoint and the waterline target. The value is null if the RM has not provided the data or the statistical range cannot be matched.
   * 
   * @example
   * 3
   * 
   * **if can be null:**
   * true
   */
  idleSessionSlots?: number;
  /**
   * @remarks
   * Obtained from the sum of PENDING and RESUMING in RM sandboxPhaseCounts. If a phase is missing when phase statistics are obtained, it is counted as 0.
   * 
   * @example
   * 1
   * 
   * **if can be null:**
   * true
   */
  provisioningInstances?: number;
  /**
   * @remarks
   * Obtained from RM autoScalingStatus.readySandboxes.
   * 
   * @example
   * 1
   * 
   * **if can be null:**
   * true
   */
  readyInstances?: number;
  static names(): { [key: string]: string } {
    return {
      currentInstances: 'currentInstances',
      idleSessionSlots: 'idleSessionSlots',
      provisioningInstances: 'provisioningInstances',
      readyInstances: 'readyInstances',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentInstances: 'number',
      idleSessionSlots: 'number',
      provisioningInstances: 'number',
      readyInstances: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyDataTarget extends $dara.Model {
  /**
   * @remarks
   * The ID of the target agent. This parameter is returned when the target type is AGENT_VERSION.
   * 
   * @example
   * agent-123456
   */
  agentId?: string;
  /**
   * @remarks
   * The version number of the target agent. This parameter is returned when the target type is AGENT_VERSION.
   * 
   * @example
   * v1
   */
  agentVersion?: string;
  /**
   * @remarks
   * The type of the collaboration component. This parameter is returned when the target type is TEAM_COLLABORATION.
   * 
   * @example
   * ELEMENT_WEB
   */
  collaborationComponent?: string;
  /**
   * @remarks
   * The ID of the workspace resource binding associated with the target collaboration component. This parameter is returned when the target type is TEAM_COLLABORATION.
   * 
   * @example
   * wrb-123456
   */
  resourceBindingId?: string;
  /**
   * @remarks
   * The target type. Valid values: AGENT_VERSION and TEAM_COLLABORATION.
   * 
   * @example
   * AGENT_VERSION
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      agentVersion: 'agentVersion',
      collaborationComponent: 'collaborationComponent',
      resourceBindingId: 'resourceBindingId',
      targetType: 'targetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      agentVersion: 'string',
      collaborationComponent: 'string',
      resourceBindingId: 'string',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of access URLs for the service endpoint.
   */
  accessUrls?: GetServiceEndpointResponseBodyDataAccessUrls[];
  /**
   * @remarks
   * The authentication configuration of the service endpoint.
   */
  authentication?: GetServiceEndpointResponseBodyDataAuthentication;
  /**
   * @remarks
   * The creation time in UTC format compliant with RFC 3339.
   * 
   * @example
   * 2026-08-12T03:04:05Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The current number of instances. This parameter is read-only. For Get operations, it queries RM sandboxPhaseCounts.RUNNING based on the endpoint runtimeKey. For Create and Update operations, it returns null. The value is a non-negative integer. If statistics are unavailable, null is returned. This value is not replaced by baseline upper and lower limits, target quantities, or the READY state. Unavailable statistics do not block submission.
   * 
   * @example
   * 2
   * 
   * **if can be null:**
   * true
   */
  currentInstances?: number;
  /**
   * @remarks
   * Read-only and returned only in details. The console reads autoScalingStatus.effectiveLimits in the same RM detail request that queries the current number of instances. This indicates the upper and lower limits currently adopted by the RM, not the saved basic configuration or the actual number of instances. The value is null if it is not applicable, the running object does not exist, the identity does not match, the query fails, or the RM does not return a valid range. Configuration values are not used as substitutes, and this field is not used for edit backfill or submission.
   * 
   * @example
   * {"minSandboxCount":8,"maxSandboxCount":20}
   * 
   * **if can be null:**
   * true
   */
  effectiveCapacity?: GetServiceEndpointResponseBodyDataEffectiveCapacity;
  /**
   * @remarks
   * The result of combining publicAccessEnabled with the public inbound access upper limit of the workspace. The value is true only when both allow public inbound access. This parameter only indicates the policy target and does not mean that the public network entry has been published. The actual status is subject to accessUrls and status.
   */
  effectivePublicAccessEnabled?: boolean;
  /**
   * @remarks
   * Used for edit backfill, not the current effective upper and lower limits or the actual number of instances. The Get operation preferentially returns the saved configuration. If no configuration is saved, an endpoint that supports elasticity backfills the basic values from the frozen configuration of the expected runtime or the bound version configuration when the runtime is not yet established. Successful publication is not required. The value is null if the source is temporarily unavailable or no applicable configuration exists, but the status and statusReason are still returned. The Create and Update operations return only the saved configuration, and the value is null if no configuration is saved. The historical basic capacity can exceed 100, and the read value is not truncated.
   * 
   * **if can be null:**
   * true
   */
  elasticityPolicy?: GetServiceEndpointResponseBodyDataElasticityPolicy;
  /**
   * @remarks
   * The type of the service endpoint. DEFAULT indicates a default endpoint created and maintained by the platform. NAMED indicates a named endpoint explicitly created by a user.
   * 
   * @example
   * NAMED
   */
  endpointType?: string;
  /**
   * @remarks
   * The name of the service endpoint. The name must be unique within the workspace and 1 to 128 characters in length.
   * 
   * @example
   * my-agent-endpoint
   */
  name?: string;
  /**
   * @remarks
   * The expected public inbound access status configured by the user on the service endpoint. For historical service endpoints where this parameter has not been configured, true is returned. This parameter only indicates the configuration expectation. The actual availability of the public IP address is subject to accessUrls and status.
   */
  publicAccessEnabled?: boolean;
  /**
   * @remarks
   * The region ID of the service endpoint.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The service endpoint ID.
   * 
   * @example
   * se-123456
   */
  serviceEndpointId?: string;
  /**
   * @remarks
   * Read-only details. Reads the Resource Manager (RM) once by the runtimeKey of this endpoint. The value is null if there is no independent runtime or the observation is unavailable. The items and effective limits used for waterline comparison must come from the same capacity range. Unaligned observation items are null, and 0 indicates that zero is actually observed.
   * 
   * **if can be null:**
   * true
   */
  sessionCapacity?: GetServiceEndpointResponseBodyDataSessionCapacity;
  /**
   * @remarks
   * The status of the service endpoint. Valid values: CREATING, READY, UPDATING, DEGRADED, DISABLED, and DELETING.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The reason for the service endpoint status. A specific reason is returned when the status is abnormal.
   * 
   * @example
   * ServiceEndpoint.Provider.Unavailable: no provider for the target type
   */
  statusReason?: string;
  /**
   * @remarks
   * The protocol types declared by the current effective agent version, such as agui, openai-chat-completion, or custom. The value is null if the current effective version cannot be determined.
   * 
   * @example
   * ["agui","openai-chat-completion"]
   * 
   * **if can be null:**
   * true
   */
  supportedProtocols?: string[];
  /**
   * @remarks
   * The target routing configuration of the service endpoint.
   */
  target?: GetServiceEndpointResponseBodyDataTarget;
  /**
   * @remarks
   * The time of the last modification in UTC format compliant with RFC 3339.
   * 
   * @example
   * 2026-08-12T03:04:05Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * ws-123456
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      accessUrls: 'accessUrls',
      authentication: 'authentication',
      createdAt: 'createdAt',
      currentInstances: 'currentInstances',
      effectiveCapacity: 'effectiveCapacity',
      effectivePublicAccessEnabled: 'effectivePublicAccessEnabled',
      elasticityPolicy: 'elasticityPolicy',
      endpointType: 'endpointType',
      name: 'name',
      publicAccessEnabled: 'publicAccessEnabled',
      regionId: 'regionId',
      serviceEndpointId: 'serviceEndpointId',
      sessionCapacity: 'sessionCapacity',
      status: 'status',
      statusReason: 'statusReason',
      supportedProtocols: 'supportedProtocols',
      target: 'target',
      updatedAt: 'updatedAt',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessUrls: { 'type': 'array', 'itemType': GetServiceEndpointResponseBodyDataAccessUrls },
      authentication: GetServiceEndpointResponseBodyDataAuthentication,
      createdAt: 'string',
      currentInstances: 'number',
      effectiveCapacity: GetServiceEndpointResponseBodyDataEffectiveCapacity,
      effectivePublicAccessEnabled: 'boolean',
      elasticityPolicy: GetServiceEndpointResponseBodyDataElasticityPolicy,
      endpointType: 'string',
      name: 'string',
      publicAccessEnabled: 'boolean',
      regionId: 'string',
      serviceEndpointId: 'string',
      sessionCapacity: GetServiceEndpointResponseBodyDataSessionCapacity,
      status: 'string',
      statusReason: 'string',
      supportedProtocols: { 'type': 'array', 'itemType': 'string' },
      target: GetServiceEndpointResponseBodyDataTarget,
      updatedAt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.accessUrls)) {
      $dara.Model.validateArray(this.accessUrls);
    }
    if(this.authentication && typeof (this.authentication as any).validate === 'function') {
      (this.authentication as any).validate();
    }
    if(this.effectiveCapacity && typeof (this.effectiveCapacity as any).validate === 'function') {
      (this.effectiveCapacity as any).validate();
    }
    if(this.elasticityPolicy && typeof (this.elasticityPolicy as any).validate === 'function') {
      (this.elasticityPolicy as any).validate();
    }
    if(this.sessionCapacity && typeof (this.sessionCapacity as any).validate === 'function') {
      (this.sessionCapacity as any).validate();
    }
    if(Array.isArray(this.supportedProtocols)) {
      $dara.Model.validateArray(this.supportedProtocols);
    }
    if(this.target && typeof (this.target as any).validate === 'function') {
      (this.target as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetServiceEndpointResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The service endpoint details.
   */
  data?: GetServiceEndpointResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The response message. Returns an error description if the request fails.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-123456
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetServiceEndpointResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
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

