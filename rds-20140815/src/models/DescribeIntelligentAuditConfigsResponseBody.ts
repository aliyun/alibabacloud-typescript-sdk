// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIntelligentAuditConfigsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The SQL asset switch flag. This field is read separately from AuditStatus. Do not infer that the asset is enabled based solely on a successful request.
   * 
   * @example
   * false
   */
  auditEnabled?: boolean;
  /**
   * @remarks
   * The retention period of SQL asset details for the instance, in days. Valid values: 7, 30, 90, 180, and 365. If this parameter is omitted, the existing configuration is retained. The default value for the first configuration is 7.
   * 
   * @example
   * 7
   */
  auditRetentionDays?: number;
  /**
   * @remarks
   * The current status of the SQL asset. Valid values: DISABLED, PENDING, ACTIVE, FAILED, UNKNOWN, and UNSUPPORTED. PENDING indicates that the process is not complete.
   * 
   * @example
   * ACTIVE
   */
  auditStatus?: string;
  /**
   * @remarks
   * The time when the configuration was updated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1796083200000
   */
  configUpdatedAt?: number;
  /**
   * @remarks
   * The ID of the ApsaraDB RDS instance. The instance must belong to the current caller account.
   * 
   * @example
   * rm-example
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * The SQL asset delivery mode returned by the current service. The value is displayed as actually returned. Do not infer billing or completeness based on the mode name.
   * 
   * @example
   * delivery-mode-from-response
   */
  deliveryMode?: string;
  /**
   * @remarks
   * The database DPI engine identifier, such as mysql. Do not infer the availability of a specific database DPI engine version based on this field.
   * 
   * @example
   * mysql
   */
  engine?: string;
  /**
   * @remarks
   * The error code of the current failed item or task. The actual returned value prevails.
   * 
   * @example
   * example
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message of the current failed item or task. Retain the RequestId for troubleshooting.
   * 
   * @example
   * example
   */
  errorMessage?: string;
  /**
   * @remarks
   * Specifies whether to retain the legacy SQL asset delivery configuration. If this parameter is omitted, the existing configuration is retained. The default value for the first configuration is true.
   * 
   * @example
   * false
   */
  keepOldAudit?: boolean;
  /**
   * @remarks
   * The ID of the most recent SQL asset change task for the instance. You can use this ID to query task details by calling DescribeTaskInfo.
   * 
   * @example
   * 1
   */
  lastTaskId?: number;
  /**
   * @remarks
   * The current pending or exception reason. An empty value does not independently prove that the task is complete.
   * 
   * @example
   * example
   */
  pendingReason?: string;
  /**
   * @remarks
   * The region ID of the instance. The request uses the ApsaraDB RDS endpoint of this region.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The retention cleanup switch returned by the service. Do not infer that cleanup is enabled based solely on the retention period.
   * 
   * @example
   * false
   */
  retentionCleanupEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      auditEnabled: 'AuditEnabled',
      auditRetentionDays: 'AuditRetentionDays',
      auditStatus: 'AuditStatus',
      configUpdatedAt: 'ConfigUpdatedAt',
      DBInstanceName: 'DBInstanceName',
      deliveryMode: 'DeliveryMode',
      engine: 'Engine',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      keepOldAudit: 'KeepOldAudit',
      lastTaskId: 'LastTaskId',
      pendingReason: 'PendingReason',
      regionId: 'RegionId',
      retentionCleanupEnabled: 'RetentionCleanupEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditEnabled: 'boolean',
      auditRetentionDays: 'number',
      auditStatus: 'string',
      configUpdatedAt: 'number',
      DBInstanceName: 'string',
      deliveryMode: 'string',
      engine: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      keepOldAudit: 'boolean',
      lastTaskId: 'number',
      pendingReason: 'string',
      regionId: 'string',
      retentionCleanupEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeIntelligentAuditConfigsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of instances that have SQL assets enabled.
   * 
   * @example
   * 1
   */
  enabledCount?: number;
  /**
   * @remarks
   * The number of instances that failed to be queried or configured.
   * 
   * @example
   * 1
   */
  failedCount?: number;
  /**
   * @remarks
   * The list of SQL asset configurations for instances.
   * 
   * @example
   * [{"AuditEnabled":false,"AuditRetentionDays":7,"AuditStatus":"ACTIVE","ConfigUpdatedAt":1796083200000,"DBInstanceName":"rm-example","DeliveryMode":"delivery-mode-from-response","Engine":"mysql","ErrorCode":"example","ErrorMessage":"example","KeepOldAudit":false,"LastTaskId":1,"PendingReason":"example","RegionId":"cn-beijing","RetentionCleanupEnabled":false}]
   */
  items?: DescribeIntelligentAuditConfigsResponseBodyItems[];
  /**
   * @remarks
   * The cursor for the next page. An empty value indicates that the last page is reached.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of instances returned on the current page.
   * 
   * @example
   * 1
   */
  pageCount?: number;
  /**
   * @remarks
   * The number of instances with configuration changes in progress.
   * 
   * @example
   * 1
   */
  pendingCount?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 4C467B38-3910-447D-87BC-AC049166F216
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of returned results in specified instance mode. This field is not returned in discovery mode.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      enabledCount: 'EnabledCount',
      failedCount: 'FailedCount',
      items: 'Items',
      nextToken: 'NextToken',
      pageCount: 'PageCount',
      pendingCount: 'PendingCount',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabledCount: 'number',
      failedCount: 'number',
      items: { 'type': 'array', 'itemType': DescribeIntelligentAuditConfigsResponseBodyItems },
      nextToken: 'string',
      pageCount: 'number',
      pendingCount: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

