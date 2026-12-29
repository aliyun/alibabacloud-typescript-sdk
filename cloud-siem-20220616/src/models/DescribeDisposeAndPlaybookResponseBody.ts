// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDisposeAndPlaybookResponseBodyDataPageInfo extends $dara.Model {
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
   * The number of entries per page.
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

export class DescribeDisposeAndPlaybookResponseBodyDataResponseDataPlaybookList extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the playbook is available. Valid values:
   * 
   * - 1: Available.
   * - 0: Unavailable.
   * 
   * @example
   * 1
   */
  available?: string;
  /**
   * @remarks
   * The playbook description.
   * 
   * @example
   * WafBlockIP
   */
  description?: string;
  /**
   * @remarks
   * The display name of the playbook.
   * 
   * @example
   * WafBlockIP
   */
  displayName?: string;
  /**
   * @remarks
   * The handling status.
   * 
   * @example
   * 200
   */
  disposeStatus?: string;
  /**
   * @remarks
   * The error message for the handling operation.
   * 
   * @example
   * DisposalEntity failed which description is Aegis Quarantine File , return_info failed which description is Check Aegis Process Result , [ERROR DETAIL] *******.php:file not found
   */
  errorMessage?: string;
  /**
   * @remarks
   * The name of the playbook, which is the unique identifier of the playbook.
   * 
   * @example
   * kill_process_isolate_file
   */
  name?: string;
  /**
   * @remarks
   * The playbook opcode, which corresponds to the recommended playbook opcode for handling the entity.
   * 
   * @example
   * 7
   */
  opCode?: string;
  /**
   * @remarks
   * Indicates whether one-click event handling is selected by default. Valid values:
   * 
   * - 2: Selected. 
   * - 1: Displayed only.
   * 
   * @example
   * 2
   */
  opLevel?: string;
  /**
   * @remarks
   * The parameter list of the playbook and the corresponding parameter properties.
   */
  paramConfig?: any[];
  /**
   * @remarks
   * The opcode configuration.
   * 
   * @example
   * {"opCode":"3"}
   */
  taskConfig?: string;
  /**
   * @remarks
   * The code indicating why the playbook is unavailable. Valid values:
   * 
   * - PARAM_INVALID: Invalid input parameters. 
   * - NO_INGESTION: The corresponding product is not integrated.
   * 
   * @example
   * PARAM_INVALID
   */
  unAvailableCode?: string;
  /**
   * @remarks
   * The UUID of the playbook, which is the unique identifier of the playbook.
   * 
   * @example
   * kill_process_isolate_file
   */
  uuid?: string;
  /**
   * @remarks
   * Indicates whether the playbook is a WAF playbook. Valid values:
   * 
   * - true: Yes.
   * - false: No.
   * 
   * @example
   * false
   */
  wafPlaybook?: boolean;
  static names(): { [key: string]: string } {
    return {
      available: 'Available',
      description: 'Description',
      displayName: 'DisplayName',
      disposeStatus: 'DisposeStatus',
      errorMessage: 'ErrorMessage',
      name: 'Name',
      opCode: 'OpCode',
      opLevel: 'OpLevel',
      paramConfig: 'ParamConfig',
      taskConfig: 'TaskConfig',
      unAvailableCode: 'UnAvailableCode',
      uuid: 'Uuid',
      wafPlaybook: 'WafPlaybook',
    };
  }

  static types(): { [key: string]: any } {
    return {
      available: 'string',
      description: 'string',
      displayName: 'string',
      disposeStatus: 'string',
      errorMessage: 'string',
      name: 'string',
      opCode: 'string',
      opLevel: 'string',
      paramConfig: { 'type': 'array', 'itemType': 'any' },
      taskConfig: 'string',
      unAvailableCode: 'string',
      uuid: 'string',
      wafPlaybook: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.paramConfig)) {
      $dara.Model.validateArray(this.paramConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDisposeAndPlaybookResponseBodyDataResponseData extends $dara.Model {
  /**
   * @remarks
   * The number of alerts associated with the entity.
   * 
   * @example
   * 1
   */
  alertNum?: number;
  /**
   * @remarks
   * The target object.
   * 
   * @example
   * 192.168.*.*
   */
  dispose?: string;
  /**
   * @remarks
   * The entity ID.
   * 
   * @example
   * 12345****
   */
  entityId?: number;
  /**
   * @remarks
   * The entity information.
   * 
   * @example
   * {"file_path": "c:/www/leixi.jsp","file_hash": "aa0ca926ad948cd820e0a3d9a18c****","host_uuid": "efed2cf7-0b77-45d9-a97b-d2cf246b****","malware_type": "${aliyun.siem.sas.alert_tag.webshell}","host_name": "launch-advisor-2023****"}
   */
  entityInfo?: { [key: string]: any };
  /**
   * @remarks
   * The entity type. Valid values:
   * - ip: IP address.
   * - domain: domain name.
   * - url: URL.
   * - process: process.
   * - file: file.
   * - host: host.
   * 
   * @example
   * ip
   */
  entityType?: string;
  /**
   * @remarks
   * The entity UUID.
   * 
   * @example
   * 85ea4241-798f-4684-a876-65d4f0c3****
   */
  entityUuid?: string;
  /**
   * @remarks
   * The key-value pairs of opcode and opLevel.
   * 
   * @example
   * {"key":"{\"7\",\"2\"}"}
   */
  opcodeMap?: { [key: string]: string };
  /**
   * @remarks
   * The recommended playbook code for entity handling.
   * 
   * @example
   * [1,3]
   */
  opcodeSet?: string[];
  /**
   * @remarks
   * The list of playbooks that can handle the entity.
   * 
   * @example
   * [{"name":"Security Center-ECS Security","code":"1"}]
   */
  playbookList?: DescribeDisposeAndPlaybookResponseBodyDataResponseDataPlaybookList[];
  /**
   * @remarks
   * The handling scope, which is a list of user IDs available for handling.
   * 
   * @example
   * ["[127608589417****]"]
   */
  scope?: any[];
  static names(): { [key: string]: string } {
    return {
      alertNum: 'AlertNum',
      dispose: 'Dispose',
      entityId: 'EntityId',
      entityInfo: 'EntityInfo',
      entityType: 'EntityType',
      entityUuid: 'EntityUuid',
      opcodeMap: 'OpcodeMap',
      opcodeSet: 'OpcodeSet',
      playbookList: 'PlaybookList',
      scope: 'Scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertNum: 'number',
      dispose: 'string',
      entityId: 'number',
      entityInfo: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      entityType: 'string',
      entityUuid: 'string',
      opcodeMap: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      opcodeSet: { 'type': 'array', 'itemType': 'string' },
      playbookList: { 'type': 'array', 'itemType': DescribeDisposeAndPlaybookResponseBodyDataResponseDataPlaybookList },
      scope: { 'type': 'array', 'itemType': 'any' },
    };
  }

  validate() {
    if(this.entityInfo) {
      $dara.Model.validateMap(this.entityInfo);
    }
    if(this.opcodeMap) {
      $dara.Model.validateMap(this.opcodeMap);
    }
    if(Array.isArray(this.opcodeSet)) {
      $dara.Model.validateArray(this.opcodeSet);
    }
    if(Array.isArray(this.playbookList)) {
      $dara.Model.validateArray(this.playbookList);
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

export class DescribeDisposeAndPlaybookResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether an available handling playbook exists.
   */
  available?: boolean;
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeDisposeAndPlaybookResponseBodyDataPageInfo;
  /**
   * @remarks
   * The detailed data.
   */
  responseData?: DescribeDisposeAndPlaybookResponseBodyDataResponseData[];
  static names(): { [key: string]: string } {
    return {
      available: 'Available',
      pageInfo: 'PageInfo',
      responseData: 'ResponseData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      available: 'boolean',
      pageInfo: DescribeDisposeAndPlaybookResponseBodyDataPageInfo,
      responseData: { 'type': 'array', 'itemType': DescribeDisposeAndPlaybookResponseBodyDataResponseData },
    };
  }

  validate() {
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

export class DescribeDisposeAndPlaybookResponseBody extends $dara.Model {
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
   * The response data.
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
   *       "EntityId": 0,
   *       "EntityType": "ip",
   *       "OpcodeMap": {
   *         "key": "{\"7\",\"2\"}"
   *       },
   *       "OpcodeSet": [
   *         "7"
   *       ],
   *       "EntityInfo": {
   *         "file_path": "c:/www/leixi.jsp",
   *         "file_hash": "aa0ca926ad948cd820e0a3d9a18c****",
   *         "host_uuid": "efed2cf7-0b77-45d9-a97b-d2cf246b****",
   *         "malware_type": "${aliyun.siem.sas.alert_tag.webshell}",
   *         "host_name": "launch-advisor-2023****"
   *       },
   *       "Dispose": "192.168.*.*",
   *       "Scope": [
   *         "[127608589417****]"
   *       ],
   *       "PlaybookList": [
   *         {
   *           "OpCode": "7",
   *           "OpLevel": "2",
   *           "Description": "WafBlockIP",
   *           "DisplayName": "WafBlockIP",
   *           "TaskConfig": "{\"opCode\":\"3\"}",
   *           "Name": "kill_process_isolate_file",
   *           "Uuid": "kill_process_isolate_file",
   *           "ParamConfig": [
   *             "{\n\t\"ParamConfig\": [\n\t\t{\n\t\t\t\"Field\": \"dispose\",\n\t\t\t\"Necessary\": true,\n\t\t\t\"CheckField\": \"[{&quot;fieldPath&quot;:&quot;$.ip&quot;,&quot;fieldName&quot;:&quot;ip&quot;}]\"\n\t\t},\n\t\t{\n\t\t\t\"Field\": \"alert\",\n\t\t\t\"Necessary\": true,\n\t\t\t\"CheckField\": \"[{&quot;fieldPath&quot;:&quot;$.host_uuid&quot;,&quot;fieldName&quot;:&quot;host_uuid&quot;}]\"\n\t\t},\n\t\t{\n\t\t\t\"Field\": \"scope\",\n\t\t\t\"Necessary\": true,\n\t\t\t\"Value\": \"$.main_user_id\"\n\t\t},\n\t\t{\n\t\t\t\"Field\": \"startTime\",\n\t\t\t\"Necessary\": true\n\t\t},\n\t\t{\n\t\t\t\"Field\": \"endTime\",\n\t\t\t\"Necessary\": true\n\t\t}\n\t]\n}"
   *           ],
   *           "WafPlaybook": false,
   *           "Available": "1",
   *           "UnAvailableCode": "PARAM_INVALID",
   *           "DisposeStatus": "200",
   *           "ErrorMessage": "DisposalEntity failed which description is Aegis Quarantine File , return_info failed which description is Check Aegis Process Result , [ERROR DETAIL] *******.php:file not found"
   *         }
   *       ],
   *       "AlertNum": 1,
   *       "EntityUuid": "85ea4241-798f-4684-a876-65d4f0c3****"
   *     }
   *   ],
   *   "Available": true
   * }
   */
  data?: DescribeDisposeAndPlaybookResponseBodyData;
  /**
   * @remarks
   * The response message.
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
      data: DescribeDisposeAndPlaybookResponseBodyData,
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

