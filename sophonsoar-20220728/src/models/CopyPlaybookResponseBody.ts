// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CopyPlaybookResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The enabled status of the playbook. Valid values:
   * 
   * - 1: The playbook is enabled.
   * 
   * - 0: The playbook is disabled.
   * 
   * @example
   * 1
   */
  active?: number;
  /**
   * @remarks
   * The description of the playbook.
   * 
   * @example
   * This is a action of processing for WAF
   */
  description?: string;
  /**
   * @remarks
   * The name of the copied playbook.
   * 
   * @example
   * 11111
   */
  displayName?: string;
  /**
   * @remarks
   * The number of failed executions of the playbook.
   * 
   * @example
   * 1
   */
  failNum?: number;
  /**
   * @remarks
   * The execution failure rate of the playbook.
   * 
   * @example
   * 0.5
   */
  failRate?: number;
  /**
   * @remarks
   * The creation time of the playbook. Format: 13-digit timestamp.
   * 
   * @example
   * 1655951601000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The modification time of the playbook. Format: 13-digit timestamp.
   * 
   * @example
   * 1638270967000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The number of historical versions of the playbook.
   * 
   * @example
   * 1
   */
  historyMd5?: number;
  /**
   * @remarks
   * The input parameters of the playbook.
   * 
   * @example
   * [{\"name\":\"1\",\"dataType\":\"String\",\"required\":false,\"isArray\":false,\"example\":\"\",\"description\":\"\",\"id\":0,\"typeName\":\"String\",\"dataClass\":\"normal\"}]
   */
  inputParams?: string;
  /**
   * @remarks
   * The last execution time of the playbook. Format: 13-digit timestamp.
   * 
   * @example
   * 1725258397847
   */
  lastRuntime?: number;
  /**
   * @remarks
   * The MD5 hash of the published version of the playbook.
   * 
   * @example
   * 037046****1b00c4717963818ccbf2xx
   */
  logicReleaseTaskflowMd5?: string;
  /**
   * @remarks
   * The output parameters of the playbook.
   * 
   * @example
   * []
   */
  outputParams?: string;
  /**
   * @remarks
   * The type of the playbook. Valid values:
   * 
   * - preset: predefined playbook.
   * 
   * - user: custom playbook.
   * 
   * @example
   * user
   */
  ownType?: string;
  /**
   * @remarks
   * The operation permission of the playbook. Valid values:
   * 
   * - 1: not editable, view only.
   * 
   * - 2: editable.
   * 
   * @example
   * 1
   */
  permission?: number;
  /**
   * @remarks
   * The status of the playbook.
   * 
   * @example
   * 1
   */
  playbookStatus?: number;
  /**
   * @remarks
   * The UUID of the copied playbook.
   * 
   * @example
   * 9e38111e-9794-4784-9ca8-xxxxxxx
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The number of successful executions of the playbook.
   * 
   * @example
   * 1
   */
  succNum?: number;
  /**
   * @remarks
   * The user ID to which the playbook belongs.
   * 
   * @example
   * 13760*****8718726
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      active: 'Active',
      description: 'Description',
      displayName: 'DisplayName',
      failNum: 'FailNum',
      failRate: 'FailRate',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      historyMd5: 'HistoryMd5',
      inputParams: 'InputParams',
      lastRuntime: 'LastRuntime',
      logicReleaseTaskflowMd5: 'LogicReleaseTaskflowMd5',
      outputParams: 'OutputParams',
      ownType: 'OwnType',
      permission: 'Permission',
      playbookStatus: 'PlaybookStatus',
      playbookUuid: 'PlaybookUuid',
      succNum: 'SuccNum',
      tenantId: 'TenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      active: 'number',
      description: 'string',
      displayName: 'string',
      failNum: 'number',
      failRate: 'number',
      gmtCreate: 'number',
      gmtModified: 'number',
      historyMd5: 'number',
      inputParams: 'string',
      lastRuntime: 'number',
      logicReleaseTaskflowMd5: 'string',
      outputParams: 'string',
      ownType: 'string',
      permission: 'number',
      playbookStatus: 'number',
      playbookUuid: 'string',
      succNum: 'number',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CopyPlaybookResponseBodyPage extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in a paginated query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in a paginated query.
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
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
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

export class CopyPlaybookResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned result information.
   * In actual calls, the Data object typically returns only the PlaybookUuid field. The other fields (DisplayName, OwnType, Active, LastRuntime, Permission, GmtCreate, GmtModified, HistoryMd5, SuccNum, FailNum, FailRate, InputParams, OutputParams, Description, LogicReleaseTaskflowMd5, PlaybookStatus, TenantId) may not be returned.
   */
  data?: CopyPlaybookResponseBodyData;
  /**
   * @remarks
   * The pagination information.
   */
  page?: CopyPlaybookResponseBodyPage;
  /**
   * @remarks
   * The request ID, which is a unique identifier generated by Alibaba Cloud for the request. You can use it to troubleshoot issues.
   * 
   * @example
   * 2EC05B06-****-5F3E-****-3B1FAD76087A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      page: 'Page',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: CopyPlaybookResponseBodyData,
      page: CopyPlaybookResponseBodyPage,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(this.page && typeof (this.page as any).validate === 'function') {
      (this.page as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

