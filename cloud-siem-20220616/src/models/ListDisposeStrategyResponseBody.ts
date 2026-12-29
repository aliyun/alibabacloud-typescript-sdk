// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDisposeStrategyResponseBodyDataGroupsGroupMeta extends $dara.Model {
  /**
   * @remarks
   * The information about the group.
   * 
   * @example
   * {"entityType":"process"}
   */
  groupInfo?: any;
  static names(): { [key: string]: string } {
    return {
      groupInfo: 'GroupInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupInfo: 'any',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisposeStrategyResponseBodyDataGroups extends $dara.Model {
  /**
   * @remarks
   * The number of failed handling records in the group.
   * 
   * @example
   * 2
   */
  failedCount?: number;
  /**
   * @remarks
   * The first occurrence time of the handling records in the group. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 0
   */
  firstOccurrenceTime?: number;
  /**
   * @remarks
   * The grouping dimension.
   * 
   * @example
   * Strategy
   */
  groupBy?: string;
  /**
   * @remarks
   * The grouping key.
   * 
   * @example
   * fedcba9876543210fedcba9876543210
   */
  groupKey?: string;
  /**
   * @remarks
   * The metadata of the group.
   */
  groupMeta?: ListDisposeStrategyResponseBodyDataGroupsGroupMeta;
  /**
   * @remarks
   * The name of the response record group.
   * 
   * @example
   * Automatic response rule
   */
  groupName?: string;
  /**
   * @remarks
   * The title of the group.
   * 
   * @example
   * Automatic response rule
   */
  groupTitle?: string;
  /**
   * @remarks
   * The last occurrence time of the handling records in the group. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 0
   */
  lastOccurrenceTime?: number;
  /**
   * @remarks
   * The latest modification time of the handling records in the group. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 0
   */
  latestModifiedTime?: number;
  /**
   * @remarks
   * The number of running response records in the group.
   * 
   * @example
   * 2
   */
  runningCount?: number;
  /**
   * @remarks
   * The number of successful response records in the group.
   * 
   * @example
   * 6
   */
  successCount?: number;
  /**
   * @remarks
   * The total number of response records in the group.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedCount: 'FailedCount',
      firstOccurrenceTime: 'FirstOccurrenceTime',
      groupBy: 'GroupBy',
      groupKey: 'GroupKey',
      groupMeta: 'GroupMeta',
      groupName: 'GroupName',
      groupTitle: 'GroupTitle',
      lastOccurrenceTime: 'LastOccurrenceTime',
      latestModifiedTime: 'LatestModifiedTime',
      runningCount: 'RunningCount',
      successCount: 'SuccessCount',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedCount: 'number',
      firstOccurrenceTime: 'number',
      groupBy: 'string',
      groupKey: 'string',
      groupMeta: ListDisposeStrategyResponseBodyDataGroupsGroupMeta,
      groupName: 'string',
      groupTitle: 'string',
      lastOccurrenceTime: 'number',
      latestModifiedTime: 'number',
      runningCount: 'number',
      successCount: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.groupMeta && typeof (this.groupMeta as any).validate === 'function') {
      (this.groupMeta as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisposeStrategyResponseBodyDataPageInfo extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisposeStrategyResponseBodyDataResponseData extends $dara.Model {
  /**
   * @remarks
   * The name of the associated alert.
   * 
   * @example
   * Try SNMP weak password
   */
  alertName?: string;
  /**
   * @remarks
   * The UUID of the alert.
   * 
   * @example
   * sas_71e24437d2797ce8fc59692905a4****
   */
  alertUuid?: string;
  /**
   * @remarks
   * The ID of the primary account associated with the policy in Security Information and Event Management (SIEM).
   * 
   * @example
   * 127608589417****
   */
  aliuid?: number;
  /**
   * @remarks
   * The policy status. Valid values:
   * - 0: Invalid.
   * - 1: Valid.
   * 
   * @example
   * 0
   */
  effectiveStatus?: number;
  /**
   * @remarks
   * The entity details in JSON array format.
   * 
   * @example
   * [{"ip":"1.1.1.1"}]
   */
  entity?: any[];
  /**
   * @remarks
   * The entity ID.
   * 
   * @example
   * 123456789
   */
  entityId?: number;
  /**
   * @remarks
   * The entity type. Valid values:
   * - ip: IP address.
   * - process: Process.
   * - file: File.
   * 
   * @example
   * ip
   */
  entityType?: string;
  /**
   * @remarks
   * The error code of the response task.
   * 
   * @example
   * python.Internal.Params
   */
  errorCode?: string;
  /**
   * @remarks
   * The failure summary of the task.
   * 
   * @example
   * DisposalEntity failed which description is Aegis Quarantine File , return_info failed which description is Check Aegis Process Result , [ERROR DETAIL] *******.php:file not found
   */
  errorMessage?: string;
  /**
   * @remarks
   * The end time of the task. The time is in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2021-08-10 21:34:07
   */
  finishTime?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2021-01-06 16:37:29
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The modification time.
   * 
   * @example
   * 2021-01-06 16:37:29
   */
  gmtModified?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * 123
   */
  id?: number;
  /**
   * @remarks
   * The incident name.
   * 
   * @example
   * Multiple type of alerts, including Miner Network, Command line download and run malicious files, Backdoor Process, etc
   */
  incidentName?: string;
  /**
   * @remarks
   * The globally unique identifier (UUID) of the incident.
   * 
   * @example
   * 85ea4241-798f-4684-a876-65d4f0c3****
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The unique name of the playbook.
   * 
   * @example
   * WafBlockIP
   */
  playbookName?: string;
  /**
   * @remarks
   * The playbook type. Valid values:
   * - system: Manual response.
   * - custom: Event-triggered playbook.
   * - custom_alert: Alert-triggered playbook.
   * - soar-manual: Manually run playbook.
   * - soar-mdr: MDR-run playbook.
   * 
   * @example
   * system
   */
  playbookType?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * 
   * @example
   * system_aliyun_clb_process_book
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The response scope.
   * 
   * @example
   * ["[{ aliUid: 176618589410**** }]"]
   */
  scope?: any[];
  /**
   * @remarks
   * The ID of the Security Orchestration, Automation, and Response (SOAR) response policy.
   * 
   * @example
   * 577bbf90-a770-44a7-8154-586aa2d3****
   */
  sophonTaskId?: string;
  /**
   * @remarks
   * The playbook invocation status. Valid values:
   * - 200: Successful.
   * - 10: Deleted.
   * - 5: Failed.
   * - 0: Initial status.
   * 
   * @example
   * 10
   */
  status?: number;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account that configured the policy.
   * 
   * @example
   * 176555323***
   */
  subAliuid?: number;
  /**
   * @remarks
   * The parameters used to trigger the playbook in JSON format.
   * 
   * @example
   * {
   *       "file": {
   *             "op_code": "2",
   *             "file_path": "/root/alert0913/a886.jsp",
   *             "entity_type": "file",
   *             "entity_name": "a886.jsp",
   *             "file_name": "a886.jsp",
   *             "file_owner": "USER:,GROUP:",
   *             "hash_value": "5def10c9a4287d0920d86b42420b20b0",
   *             "op_level": "2",
   *             "entity_id": "/root/alert0913/a886.jsp",
   *             "host_uuid": {
   *                   "entity_type": "host",
   *                   "entity_name": "N/A",
   *                   "is_comprised": "1",
   *                   "os_type": "linux",
   *                   "entity_id": "5f58ef67-8803-4314-8d67-c87dc92b****",
   *                   "host_uuid": "5f58ef67-8803-4314-8d67-c87dc92b****",
   *                   "host_name": "N/A"
   *             },
   *             "malware_type": "${aliyun.siem.sas.alert_tag.webshell}"
   *       },
   *       "_sys_siem": {
   *             "cloudCode": "aliyun",
   *             "alertId": "89416745494****"
   *       },
   *       "scope": [
   *             {
   *                   "aliUid": 1766185894104****
   *             }
   *       ]
   * }
   */
  taskParam?: string;
  /**
   * @remarks
   * The playbook URL.
   * 
   * @example
   * {"playbookUuid":"system_aliyun_aegis_stop_container_book","requestUuid":"e8924356-448b-4301-aee9-*******"}
   */
  taskUrl?: string;
  static names(): { [key: string]: string } {
    return {
      alertName: 'AlertName',
      alertUuid: 'AlertUuid',
      aliuid: 'Aliuid',
      effectiveStatus: 'EffectiveStatus',
      entity: 'Entity',
      entityId: 'EntityId',
      entityType: 'EntityType',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      finishTime: 'FinishTime',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      id: 'Id',
      incidentName: 'IncidentName',
      incidentUuid: 'IncidentUuid',
      playbookName: 'PlaybookName',
      playbookType: 'PlaybookType',
      playbookUuid: 'PlaybookUuid',
      scope: 'Scope',
      sophonTaskId: 'SophonTaskId',
      status: 'Status',
      subAliuid: 'SubAliuid',
      taskParam: 'TaskParam',
      taskUrl: 'TaskUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertName: 'string',
      alertUuid: 'string',
      aliuid: 'number',
      effectiveStatus: 'number',
      entity: { 'type': 'array', 'itemType': 'any' },
      entityId: 'number',
      entityType: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      finishTime: 'string',
      gmtCreate: 'string',
      gmtModified: 'string',
      id: 'number',
      incidentName: 'string',
      incidentUuid: 'string',
      playbookName: 'string',
      playbookType: 'string',
      playbookUuid: 'string',
      scope: { 'type': 'array', 'itemType': 'any' },
      sophonTaskId: 'string',
      status: 'number',
      subAliuid: 'number',
      taskParam: 'string',
      taskUrl: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.entity)) {
      $dara.Model.validateArray(this.entity);
    }
    if(Array.isArray(this.scope)) {
      $dara.Model.validateArray(this.scope);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisposeStrategyResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of response record groups.
   */
  groups?: ListDisposeStrategyResponseBodyDataGroups[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListDisposeStrategyResponseBodyDataPageInfo;
  /**
   * @remarks
   * The detailed data.
   */
  responseData?: ListDisposeStrategyResponseBodyDataResponseData[];
  static names(): { [key: string]: string } {
    return {
      groups: 'Groups',
      pageInfo: 'PageInfo',
      responseData: 'ResponseData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groups: { 'type': 'array', 'itemType': ListDisposeStrategyResponseBodyDataGroups },
      pageInfo: ListDisposeStrategyResponseBodyDataPageInfo,
      responseData: { 'type': 'array', 'itemType': ListDisposeStrategyResponseBodyDataResponseData },
    };
  }

  validate() {
    if(Array.isArray(this.groups)) {
      $dara.Model.validateArray(this.groups);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.responseData)) {
      $dara.Model.validateArray(this.responseData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDisposeStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The data returned in the response.
   * 
   * @example
   * {
   *   "PageInfo": {
   *     "CurrentPage": 1,
   *     "PageSize": 10,
   *     "TotalCount": 100
   *   },
   *   "ResponseData": [
   *     {
   *       "Id": 123,
   *       "GmtCreate": "2021-01-06 16:37:29",
   *       "GmtModified": "2021-01-06 16:37:29",
   *       "Aliuid": 0,
   *       "SubAliuid": 0,
   *       "IncidentName": "Multiple type of alerts, including Miner Network, Command line download and run malicious files, Backdoor Process, etc",
   *       "Scope": [
   *         "[{ aliUid: 176618589410**** }]"
   *       ],
   *       "IncidentUuid": "85ea4241-798f-4684-a876-65d4f0c3****",
   *       "AlertUuid": "sas_71e24437d2797ce8fc59692905a4****",
   *       "SophonTaskId": "577bbf90-a770-44a7-8154-586aa2d3****",
   *       "PlaybookName": "WafBlockIP",
   *       "PlaybookUuid": "system_aliyun_clb_process_book",
   *       "PlaybookType": "system",
   *       "TaskUrl": "{\"playbookUuid\":\"system_aliyun_aegis_stop_container_book\",\"requestUuid\":\"e8924356-448b-4301-aee9-*******\"}",
   *       "EntityId": 123456789,
   *       "Entity": [
   *         "[{\"ip\":\"1.1.XX.XX\"}]"
   *       ],
   *       "EntityType": "ip",
   *       "TaskParam": "{\n      \"file\": {\n            \"op_code\": \"2\",\n            \"file_path\": \"/root/alert0913/a886.jsp\",\n            \"entity_type\": \"file\",\n            \"entity_name\": \"a886.jsp\",\n            \"file_name\": \"a886.jsp\",\n            \"file_owner\": \"USER:,GROUP:\",\n            \"hash_value\": \"5def10c9a4287d0920d86b42420b20b0\",\n            \"op_level\": \"2\",\n            \"entity_id\": \"/root/alert0913/a886.jsp\",\n            \"host_uuid\": {\n                  \"entity_type\": \"host\",\n                  \"entity_name\": \"N/A\",\n                  \"is_comprised\": \"1\",\n                  \"os_type\": \"linux\",\n                  \"entity_id\": \"5f58ef67-8803-4314-8d67-c87dc92b****\",\n                  \"host_uuid\": \"5f58ef67-8803-4314-8d67-c87dc92b****\",\n                  \"host_name\": \"N/A\"\n            },\n            \"malware_type\": \"${aliyun.siem.sas.alert_tag.webshell}\"\n      },\n      \"_sys_siem\": {\n            \"cloudCode\": \"aliyun\",\n            \"alertId\": \"89416745494****\"\n      },\n      \"scope\": [\n            {\n                  \"aliUid\": 1766185894104****\n            }\n      ]\n}",
   *       "ErrorMessage": "DisposalEntity failed which description is Aegis Quarantine File , return_info failed which description is Check Aegis Process Result , [ERROR DETAIL] *******.php:file not found",
   *       "FinishTime": "2021-08-10 21:34:07",
   *       "EffectiveStatus": 0,
   *       "Status": 10,
   *       "AlertName": "Try SNMP weak password",
   *       "ErrorCode": "python.Internal.Params"
   *     }
   *   ],
   *   "Groups": [
   *     {
   *       "GroupBy": "Strategy",
   *       "GroupKey": "fedcba9876543210fedcba9876543210",
   *       "GroupName": "Automatic response rule",
   *       "TotalCount": 10,
   *       "SuccessCount": 6,
   *       "RunningCount": 2,
   *       "FailedCount": 2,
   *       "FirstOccurrenceTime": 0,
   *       "LastOccurrenceTime": 0,
   *       "LatestModifiedTime": 0,
   *       "GroupTitle": "Automatic response rule",
   *       "GroupMeta": {
   *         "GroupInfo": "{\"entityType\":\"process\"}"
   *       }
   *     }
   *   ]
   * }
   */
  data?: ListDisposeStrategyResponseBodyData;
  /**
   * @remarks
   * The message returned for the request.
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
   * 9AAA9ED9-78F4-5021-86DC-D51C7511****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - true: Successful.
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: ListDisposeStrategyResponseBodyData,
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

